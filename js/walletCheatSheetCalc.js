// js/walletCheatSheetCalc.js
// Pure data-driven cheat-sheet builder for wallet.html.
// Takes selected credit card IDs (from walletCardIds) + selected debit card IDs
// (from walletDebitCardIds) and derives category guidance, lounges,
// fee waiver targets, and deduplicated network perks.

import { allCardProfiles, offers, exclusions } from './cardCompareData.js';
import { NETWORK_PERKS } from './networkPerks.js';
import { getCardApplyMeta } from './affiliateConfig.js';

// Map Voucher Calculator (data.js) card IDs -> cardCompareEntries IDs where they differ
export const CARD_ID_ALIASES = {
  hdfc_infinia: 'hdfc_infinia_metal',
  hdfc_swiggy: 'hdfc_swiggy_black',
  icici_times: 'icici_times_black',
  kotak_airplus: 'kotak_air_plus',
  kotak_solitare: 'kotak_solitaire',
  scapia: 'federal_scapia',
  hsbc_visaplatinum: 'hsbc_visa_platinum',
  hsbc_travelone: 'hsbc_travel_one'
};

export const CATEGORY_META = [
  { id: 'online_shopping', title: 'Online Shopping', icon: '🛒', sortMode: 'rate_desc' },
  { id: 'online_bank_offers', title: 'Online Instant Bank Offers', icon: '⚡', sortMode: 'rate_desc' },
  { id: 'swiggy', title: 'Swiggy / Instamart / Dineout', icon: '🍔', sortMode: 'rate_desc' },
  { id: 'fuel', title: 'Fuel', icon: '⛽', sortMode: 'rate_desc' },
  { id: 'dining_zomato', title: 'Dining Out (Zomato)', icon: '🍽️', sortMode: 'rate_desc' },
  { id: 'dining_pos', title: 'Dining Out (Offline POS / Apps)', icon: '🥂', sortMode: 'mixed_info' },
  { id: 'movies', title: 'Movies (BookMyShow / Cinema)', icon: '🎬', sortMode: 'cap_desc' },
  { id: 'offline_general', title: 'Offline Shopping / General', icon: '💳', sortMode: 'rate_desc' },
  { id: 'utilities_nps', title: 'Utilities / Insurance / NPS', icon: '🧾', sortMode: 'rate_desc' },
  { id: 'cc_bill_payments', title: 'Credit Card Bill Payments', icon: '🏦', sortMode: 'mixed_info' },
  { id: 'flights_hotels', title: 'Flights / Hotels / Portals', icon: '✈️', sortMode: 'rate_desc' },
  { id: 'train_ixigo', title: 'Train / ixigo Bookings', icon: '🚆', sortMode: 'rate_desc' },
  { id: 'international_forex', title: 'International / Forex', icon: '🌍', sortMode: 'mixed_info' }
];

export function resolveProfileId(rawId) {
  return CARD_ID_ALIASES[rawId] || rawId;
}

export function normalizeIdList(ids) {
  if (!Array.isArray(ids)) return [];
  const seen = new Set();
  const out = [];
  for (const id of ids) {
    if (typeof id !== 'string') continue;
    const trimmed = id.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    out.push(trimmed);
  }
  return out;
}

export function getDebitCardProfiles() {
  return allCardProfiles.filter(c => c.card_type === 'debit');
}

export function getCreditCardProfiles() {
  return allCardProfiles.filter(c => c.card_type !== 'debit');
}

function getBaseEffectivePercent(card) {
  if (card.base_reward_multiplier == null || card.base_point_value_inr == null) return 0;
  return Number((card.base_reward_multiplier * card.base_point_value_inr).toFixed(3));
}

function isExcluded(cardId, category) {
  return exclusions.some(e => e.card_id === cardId && e.category === category && e.reward_factor === 0);
}

function isUnverifiedProfile(card) {
  return card.verification_status === 'unverified' || !card.source_url;
}

/**
 * Build the full data-driven cheat sheet for the user's selected cards.
 * @param {string[]} rawCreditIds - IDs from walletCardIds (data.js IDs)
 * @param {string[]} rawDebitIds - IDs from walletDebitCardIds (cardProfile IDs)
 * @param {Array<{id: string, name: string}>} catalogCards - data.js cards for unmatched fallback names
 */
export function buildWalletCheatSheet(rawCreditIds = [], rawDebitIds = [], catalogCards = []) {
  const creditIds = normalizeIdList(rawCreditIds);
  const debitIds = normalizeIdList(rawDebitIds);

  const profileById = new Map(allCardProfiles.map(c => [c.id, c]));
  const catalogById = new Map(catalogCards.map(c => [c.id, c]));

  const matchedProfiles = [];
  const unmatchedCreditCards = [];
  const unmatchedDebitCards = [];
  const seenProfileIds = new Set();

  for (const rawId of creditIds) {
    const resolvedId = resolveProfileId(rawId);
    const profile = profileById.get(resolvedId);
    if (profile && profile.card_type !== 'debit') {
      if (!seenProfileIds.has(profile.id)) {
        seenProfileIds.add(profile.id);
        matchedProfiles.push(profile);
      }
    } else {
      const fallback = catalogById.get(rawId);
      unmatchedCreditCards.push({
        id: rawId,
        kind: 'credit',
        name: fallback ? fallback.name : `${rawId} (unrecognized ID)`,
        stale: !fallback
      });
    }
  }

  for (const debitId of debitIds) {
    const profile = profileById.get(debitId);
    if (profile && profile.card_type === 'debit') {
      if (!seenProfileIds.has(profile.id)) {
        seenProfileIds.add(profile.id);
        matchedProfiles.push(profile);
      }
    } else {
      unmatchedDebitCards.push({
        id: debitId,
        kind: 'debit',
        name: `${debitId} (unrecognized debit ID)`,
        stale: true
      });
    }
  }

  const categories = buildCategoryRankings(matchedProfiles);
  const lounges = buildLoungeSummary(matchedProfiles);
  const feeTargets = buildFeeTargets(matchedProfiles);
  const networkPerks = buildNetworkPerks(matchedProfiles);
  const gaps = buildWalletGaps(matchedProfiles);

  return {
    totalSelected: matchedProfiles.length + unmatchedCreditCards.filter(c => !c.stale).length,
    matchedCards: matchedProfiles,
    unmatchedCreditCards,
    unmatchedDebitCards,
    categories,
    lounges,
    feeTargets,
    networkPerks,
    gaps
  };
}

function sortCategoryItems(items, sortMode) {
  return [...items].sort((a, b) => {
    if (sortMode === 'markup_asc') {
      const ma = a.markupPercent ?? 99;
      const mb = b.markupPercent ?? 99;
      return ma - mb;
    }
    if (sortMode === 'cap_desc') {
      return (b.capInr ?? -1) - (a.capInr ?? -1);
    }
    if (sortMode === 'rate_desc') {
      return (b.ratePercent ?? -1) - (a.ratePercent ?? -1);
    }
    // mixed_info: keep % rates first, then rupee offers, then markup ascending
    if (a.unit !== b.unit) {
      const order = { percent: 0, inr_cap: 1, markup: 2 };
      return (order[a.unit] ?? 3) - (order[b.unit] ?? 3);
    }
    if (a.unit === 'markup') {
      return (a.markupPercent ?? 99) - (b.markupPercent ?? 99);
    }
    return (b.ratePercent ?? b.capInr ?? 0) - (a.ratePercent ?? a.capInr ?? 0);
  });
}

function buildCategoryRankings(cards) {
  const buckets = new Map();
  for (const meta of CATEGORY_META) {
    buckets.set(meta.id, []);
  }

  for (const card of cards) {
    const isDebit = card.card_type === 'debit';
    const unverified = isUnverifiedProfile(card);
    const seenCatsForCard = new Set();

    // 1. Explicit structured category_rates on cardProfile
    if (Array.isArray(card.category_rates)) {
      for (const cr of card.category_rates) {
        if (!buckets.has(cr.category)) continue;
        seenCatsForCard.add(cr.category);
        const isForex = cr.category === 'international_forex';
        const hasForexNum = typeof card.forex_markup_percent === 'number';
        buckets.get(cr.category).push({
          cardId: card.id,
          cardName: card.name,
          cardType: isDebit ? 'Debit' : 'Credit',
          unit: isForex ? 'markup' : 'percent',
          ratePercent: isForex ? null : (cr.rate_percent ?? 0),
          markupPercent: isForex ? (hasForexNum ? card.forex_markup_percent : null) : null,
          capInr: null,
          badge: isForex
            ? (hasForexNum ? `${card.forex_markup_percent}% Markup` : 'Verify Markup')
            : (cr.rate_percent > 0 ? `${cr.rate_percent}%` : 'Eligible'),
          detail: cr.cap_note || '',
          unverified,
          sourceUrl: card.source_url || null
        });
      }
    }

    // 2. Zero-forex fallback if forex_markup_percent === 0 and not already added
    if (card.forex_markup_percent === 0 && !seenCatsForCard.has('international_forex')) {
      seenCatsForCard.add('international_forex');
      buckets.get('international_forex').push({
        cardId: card.id,
        cardName: card.name,
        cardType: isDebit ? 'Debit' : 'Credit',
        unit: 'markup',
        ratePercent: null,
        markupPercent: 0,
        capInr: null,
        badge: '0% Markup',
        detail: 'Zero foreign currency markup',
        unverified,
        sourceUrl: card.source_url || null
      });
    }

    // 3. Offers-driven categories (movies & dining)
    const cardOffers = offers.filter(o => o.card_id === card.id);
    for (const offer of cardOffers) {
      if (offer.offer_type === 'movies') {
        buckets.get('movies').push({
          cardId: card.id,
          cardName: card.name,
          cardType: isDebit ? 'Debit' : 'Credit',
          unit: 'inr_cap',
          ratePercent: null,
          markupPercent: null,
          capInr: offer.estimated_value_inr || 0,
          badge: offer.estimated_value_inr ? `Up to ₹${offer.estimated_value_inr}` : 'BOGO',
          detail: offer.value_description,
          unverified: unverified || !offer.source_url,
          sourceUrl: offer.source_url || card.source_url || null
        });
      } else if (offer.offer_type === 'dining' && !seenCatsForCard.has('dining_zomato')) {
        buckets.get('dining_pos').push({
          cardId: card.id,
          cardName: card.name,
          cardType: isDebit ? 'Debit' : 'Credit',
          unit: 'inr_cap',
          ratePercent: null,
          markupPercent: null,
          capInr: offer.estimated_value_inr || 0,
          badge: offer.estimated_value_inr ? `Up to ₹${offer.estimated_value_inr}` : 'Dining Offer',
          detail: offer.value_description,
          unverified: unverified || !offer.source_url,
          sourceUrl: offer.source_url || card.source_url || null
        });
      }
    }

    // 4. Base rate fallback for offline_general if not explicitly listed and >= 1%
    if (!seenCatsForCard.has('offline_general') && !isExcluded(card.id, 'general')) {
      const basePct = getBaseEffectivePercent(card);
      if (basePct >= 1.0) {
        buckets.get('offline_general').push({
          cardId: card.id,
          cardName: card.name,
          cardType: isDebit ? 'Debit' : 'Credit',
          unit: 'percent',
          ratePercent: basePct,
          markupPercent: null,
          capInr: null,
          badge: `${basePct}%`,
          detail: `Base rate (${card.base_reward_multiplier} pts/₹100 × ₹${card.base_point_value_inr}/pt)`,
          unverified: unverified || card.base_is_estimate === 1,
          sourceUrl: card.source_url || null
        });
      }
    }
  }

  return CATEGORY_META
    .map(meta => {
      const rawItems = buckets.get(meta.id) || [];
      return {
        ...meta,
        items: sortCategoryItems(rawItems, meta.sortMode)
      };
    })
    .filter(cat => cat.items.length > 0);
}

function classifyLoungeGate(spendGateInr) {
  if (spendGateInr === 0) return { gateStatus: 'zero', sortRank: 0 };
  if (typeof spendGateInr === 'number' && spendGateInr > 0) return { gateStatus: 'spend', sortRank: 1 };
  return { gateStatus: 'unknown', sortRank: 2 };
}

function sortLounges(a, b) {
  if (a.sortRank !== b.sortRank) return a.sortRank - b.sortRank;
  return (a.spend_gate_inr || 0) - (b.spend_gate_inr || 0);
}

function buildLoungeSummary(cards) {
  const domestic = [];
  const railway = [];
  const international = [];

  for (const card of cards) {
    if (!card.lounge) continue;
    const base = {
      cardId: card.id,
      cardName: card.name,
      cardType: card.card_type === 'debit' ? 'Debit' : 'Credit',
      unverified: isUnverifiedProfile(card),
      sourceUrl: card.source_url || null
    };
    if (card.lounge.domestic) {
      domestic.push({ ...base, ...card.lounge.domestic, ...classifyLoungeGate(card.lounge.domestic.spend_gate_inr) });
    }
    if (card.lounge.railway) {
      railway.push({ ...base, ...card.lounge.railway, ...classifyLoungeGate(card.lounge.railway.spend_gate_inr) });
    }
    if (card.lounge.international) {
      international.push({ ...base, ...card.lounge.international, ...classifyLoungeGate(card.lounge.international.spend_gate_inr) });
    }
  }

  domestic.sort(sortLounges);
  railway.sort(sortLounges);

  return { domestic, railway, international };
}

function buildFeeTargets(cards) {
  const paid = [];
  const ltf = [];

  for (const card of cards) {
    const effectiveFee = card.current_annual_fee ?? card.annual_fee ?? 0;
    if (effectiveFee > 0) {
      const gstSuffix = card.fees_gst_inclusive === false ? ' + GST' : '';
      paid.push({
        cardId: card.id,
        cardName: card.name,
        cardType: card.card_type === 'debit' ? 'Debit' : 'Credit',
        annualFee: effectiveFee,
        feeLabel: `₹${effectiveFee.toLocaleString('en-IN')}${gstSuffix}/yr`,
        waiverThreshold: card.waiver_spend_threshold,
        waiverCondition: card.waiver_condition || 'No waiver condition listed',
        highlights: (card.category_rates || []).map(r => r.label).slice(0, 3),
        sourceUrl: card.source_url || null
      });
    } else {
      ltf.push({
        cardId: card.id,
        cardName: card.name,
        cardType: card.card_type === 'debit' ? 'Debit' : 'Credit',
        note: card.waiver_condition || 'Zero annual fee'
      });
    }
  }

  paid.sort((a, b) => b.annualFee - a.annualFee);
  return { paid, ltf };
}

function buildNetworkPerks(cards) {
  const byTier = new Map();

  for (const card of cards) {
    if (!card.network_tier || !NETWORK_PERKS[card.network_tier]) continue;
    if (!byTier.has(card.network_tier)) {
      byTier.set(card.network_tier, {
        ...NETWORK_PERKS[card.network_tier],
        cards: []
      });
    }
    byTier.get(card.network_tier).cards.push(card.name);
  }

  return Array.from(byTier.values());
}

function getCardCategoryRate(card, catId) {
  if (!Array.isArray(card.category_rates)) return 0;
  const match = card.category_rates.find(cr => cr.category === catId);
  return match && typeof match.rate_percent === 'number' ? match.rate_percent : 0;
}

/**
 * Identify high-impact gaps in the user's current wallet and suggest
 * top open-application cards (never invite-only) to fill them.
 */
export function buildWalletGaps(matchedProfiles) {
  if (!matchedProfiles.length) return [];
  const ownedIds = new Set(matchedProfiles.map(c => c.id));
  const candidates = allCardProfiles.filter(c => {
    if (c.card_type === 'debit' || ownedIds.has(c.id)) return false;
    const meta = getCardApplyMeta(c.id, 'wallet_gap', c.source_url);
    return meta.status === 'active' && Boolean(meta.url);
  });

  const gaps = [];

  // 1. Online Shopping (< 4%)
  const bestOwnedOnline = Math.max(0, ...matchedProfiles.map(c => getCardCategoryRate(c, 'online_shopping')));
  if (bestOwnedOnline < 4) {
    const pick = [...candidates]
      .map(c => ({ card: c, rate: getCardCategoryRate(c, 'online_shopping') }))
      .filter(x => x.rate >= 5)
      .sort((a, b) => b.rate - a.rate || (a.card.annual_fee ?? 0) - (b.card.annual_fee ?? 0))[0];
    if (pick) {
      const meta = getCardApplyMeta(pick.card.id, 'wallet_gap', pick.card.source_url);
      gaps.push({
        gapId: 'online_shopping',
        icon: '🛒',
        title: 'Online Shopping Gap',
        reason: bestOwnedOnline > 0
          ? `Your best selected card earns ${bestOwnedOnline}% online. ${pick.card.name} earns ${pick.rate}% across online merchants.`
          : `No dedicated online shopping card selected. ${pick.card.name} earns ${pick.rate}% online.`,
        cardId: pick.card.id,
        cardName: pick.card.name,
        badge: `${pick.rate}% Online`,
        ctaLabel: meta.ctaLabel,
        applyUrl: meta.url
      });
    }
  }

  // 2. Zero-Forex International
  const hasZeroForex = matchedProfiles.some(c => c.forex_markup_percent === 0);
  if (!hasZeroForex) {
    const pick = [...candidates]
      .filter(c => c.forex_markup_percent === 0)
      .sort((a, b) => (a.annual_fee ?? 0) - (b.annual_fee ?? 0))[0];
    if (pick) {
      const meta = getCardApplyMeta(pick.id, 'wallet_gap', pick.source_url);
      gaps.push({
        gapId: 'international_forex',
        icon: '🌍',
        title: 'Zero-Forex Travel Gap',
        reason: `Your wallet has no 0% forex markup card (saves ~3.5% + GST on international spends).`,
        cardId: pick.id,
        cardName: pick.name,
        badge: '0% Forex',
        ctaLabel: meta.ctaLabel,
        applyUrl: meta.url
      });
    }
  }

  // 3. Dining / Food Delivery (< 5%)
  const bestOwnedFood = Math.max(
    0,
    ...matchedProfiles.map(c => Math.max(getCardCategoryRate(c, 'swiggy'), getCardCategoryRate(c, 'dining_zomato')))
  );
  if (bestOwnedFood < 5) {
    const pick = [...candidates]
      .map(c => ({ card: c, rate: Math.max(getCardCategoryRate(c, 'swiggy'), getCardCategoryRate(c, 'dining_zomato')) }))
      .filter(x => x.rate >= 10)
      .sort((a, b) => b.rate - a.rate || (a.card.annual_fee ?? 0) - (b.card.annual_fee ?? 0))[0];
    if (pick) {
      const meta = getCardApplyMeta(pick.card.id, 'wallet_gap', pick.card.source_url);
      gaps.push({
        gapId: 'dining_delivery',
        icon: '🍔',
        title: 'Dining & Delivery Gap',
        reason: `Your current wallet earns ${bestOwnedFood > 0 ? bestOwnedFood + '%' : 'base rate'} on food/dining. ${pick.card.name} unlocks up to ${pick.rate}%.`,
        cardId: pick.card.id,
        cardName: pick.card.name,
        badge: `Up to ${pick.rate}%`,
        ctaLabel: meta.ctaLabel,
        applyUrl: meta.url
      });
    }
  }

  return gaps;
}

export function formatCheatSheetText(sheet) {
  const lines = ['CARD CHEAT SHEET (VouchWise)', ''];

  if (sheet.categories.length) {
    lines.push('--- BY CATEGORY (SELECTED CARDS) ---');
    for (const cat of sheet.categories) {
      const chain = cat.items
        .map(item => `${item.cardName} (${item.badge}${item.detail ? ` — ${item.detail}` : ''})`)
        .join(' | ');
      lines.push(`• ${cat.title}: ${chain}`);
    }
    lines.push('');
  }

  const { domestic, railway, international } = sheet.lounges;
  if (domestic.length || railway.length || international.length) {
    lines.push('--- LOUNGES ---');
    for (const l of domestic) {
      const gateTag = l.gateStatus === 'zero' ? ' [Zero spend gate]' : l.gateStatus === 'unknown' ? ' [Verify spend gate]' : '';
      lines.push(`• Domestic — ${l.cardName}: ${l.note || `${l.visits}/${l.period}`}${gateTag}`);
    }
    for (const l of railway) {
      lines.push(`• Railway — ${l.cardName}: ${l.note || `${l.visits}/${l.period}`}`);
    }
    for (const l of international) {
      lines.push(`• International — ${l.cardName}: ${l.note || `${l.visits}/${l.period}`}`);
    }
    lines.push('');
  }

  if (sheet.feeTargets.paid.length) {
    lines.push('--- PAID (NON-LTF) CARDS & FEE WAIVERS ---');
    for (const p of sheet.feeTargets.paid) {
      const waiver = p.waiverThreshold ? `Waiver: ₹${p.waiverThreshold.toLocaleString('en-IN')}/yr` : p.waiverCondition;
      lines.push(`• ${p.cardName} (${p.feeLabel}): ${waiver}`);
    }
    lines.push('');
  }

  if (sheet.networkPerks.length) {
    lines.push('--- NETWORK PERKS (VERIFY BY ISSUER/VARIANT) ---');
    for (const np of sheet.networkPerks) {
      lines.push(`• ${np.label} (${np.cards.join(', ')}):`);
      for (const perk of np.perks) {
        lines.push(`  - ${perk}`);
      }
    }
  }

  return lines.join('\n');
}
