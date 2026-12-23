// js/cardCompareEvents.js
// Imports data, calc, state, and dom. Wires events and renders results.

import { cardProfiles, getExclusionsForCard, getOffersForCard, scenarios, BUCKET_FILTER_LABELS, cardMatchesBucketFilter } from './cardCompareData.js';
import { calculateNetValue, isOfferExpired, isOfferExpiringSoon } from './cardCompareCalc.js';
import { state, setCard, setVariant, setSpend, setOption, setBucketFilter, toggleTag } from './cardCompareState.js';
import { dom } from './cardCompareDom.js';
import { getCardApplyMeta } from './affiliateConfig.js';

function fmt(n) {
  const sign = n < 0 ? '-' : '';
  n = Math.abs(Math.round(n));
  return sign + '₹' + n.toLocaleString('en-IN');
}

function getCard(id) {
  return cardProfiles.find(c => c.id === id);
}

// --- URL sync: /compare/{slugA}-vs-{slugB}?c=slugC&general=700000&travel=300000 ---
const SPEND_PARAM_MAP = {
  general: 'general',
  travel: 'travel',
  rent: 'rent',
  fuel: 'fuel',
  utility_bill_via_app: 'utility',
  insurance_premium: 'insurance',
  international_spend: 'intl'
};

function cardBySlug(slug) {
  return cardProfiles.find(c => c.slug === slug);
}

/**
 * Read the current URL (path + query string) and apply it to state,
 * where valid. Silently falls back to existing state defaults for
 * anything malformed or unrecognized.
 */
export function parseUrlIntoState() {
  const pathMatch = window.location.pathname.match(/\/compare\/([a-z0-9-]+)-vs-([a-z0-9-]+)\/?$/);
  if (pathMatch) {
    const cardFromA = cardBySlug(pathMatch[1]);
    const cardFromB = cardBySlug(pathMatch[2]);
    if (cardFromA) state.cardAId = cardFromA.id;
    if (cardFromB) state.cardBId = cardFromB.id;
  } else {
    const singleMatch = window.location.pathname.match(/\/compare\/([a-z0-9-]+)\/?$/);
    if (singleMatch) {
      const cardFromSingle = cardBySlug(singleMatch[1]);
      if (cardFromSingle) state.cardAId = cardFromSingle.id;
    }
  }

  const params = new URLSearchParams(window.location.search);
  if (params.has('c')) {
    const cardFromC = cardBySlug(params.get('c'));
    if (cardFromC) state.cardCId = cardFromC.id;
  }
  Object.entries(SPEND_PARAM_MAP).forEach(([category, param]) => {
    if (params.has(param)) setSpend(category, params.get(param));
  });
  if (params.has('va')) state.variantA = params.get('va');
  if (params.has('vb')) state.variantB = params.get('vb');
  if (params.has('vc')) state.variantC = params.get('vc');
  if (params.has('gst')) setOption('includeGst', params.get('gst') !== '0');
  if (params.has('vouchers')) setOption('includeVouchers', params.get('vouchers') !== '0');
}

/**
 * Push the current state into the URL bar (path + query string).
 */
function updateUrlFromState() {
  const cardA = getCard(state.cardAId);
  const cardB = getCard(state.cardBId);
  const cardC = getCard(state.cardCId);
  const isSubpathStatic = window.location.pathname.startsWith('/vouchwise/');
  const path = isSubpathStatic ? window.location.pathname : `/compare/${cardA.slug}-vs-${cardB.slug}`;

  const params = new URLSearchParams();
  if (cardC) params.set('c', cardC.slug);
  Object.entries(SPEND_PARAM_MAP).forEach(([category, param]) => {
    const amount = state.spend[category];
    if (amount) params.set(param, amount);
  });
  if (state.variantA) params.set('va', state.variantA);
  if (state.variantB) params.set('vb', state.variantB);
  if (state.variantC) params.set('vc', state.variantC);
  if (!state.options.includeGst) params.set('gst', '0');
  if (!state.options.includeVouchers) params.set('vouchers', '0');

  const query = params.toString();
  const url = path + (query ? '?' + query : '');
  window.history.replaceState(null, '', url);

  document.title = `${cardA.name} vs ${cardB.name} vs ${cardC.name} — Compare Cards | VouchWise`;
}

const OFFER_TYPE_LABELS = {
  lounge: 'Lounge access',
  dining: 'Dining & lifestyle',
  shopping: 'Shopping',
  travel: 'Travel',
  other: 'Other benefits'
};

function renderBenefitsList(cardId) {
  const off = getOffersForCard(cardId);
  if (!off.length) return '<p class="empty-note">No recurring offers logged for this card yet.</p>';

  const grouped = {};
  off.forEach(o => {
    const label = OFFER_TYPE_LABELS[o.offer_type] || 'Other benefits';
    (grouped[label] = grouped[label] || []).push(o);
  });

  return Object.entries(grouped).map(([label, items]) => `
    <div class="benefit-group">
      <div class="benefit-group-label">${label}</div>
      ${items.map(o => {
        const expired = isOfferExpired(o);
        const expiringSoon = !expired && isOfferExpiringSoon(o);
        const isVendor = o.offer_source === 'vendor_offer';
        const isVoucher = o.value_type === 'voucher';
        let vendorBadge = '';
        if (expired) vendorBadge = '<span class="vendor-badge expired">EXPIRED — needs update</span>';
        else if (isVendor && o.valid_until) vendorBadge = `<span class="vendor-badge${expiringSoon ? ' expiring' : ''}">Vendor offer · valid until ${o.valid_until}</span>`;
        else if (isVendor) vendorBadge = '<span class="vendor-badge">Vendor offer</span>';
        if (!expired && isVoucher && (!state.options.includeVouchers || isVendor)) {
          vendorBadge += '<span class="vendor-badge voucher-tag">Voucher/conditional — not in net total</span>';
        }
        return `
        <div class="benefit-item${expired ? ' expired-item' : ''}">
          <span class="benefit-text">${vendorBadge}${o.value_description}</span>
          ${o.estimated_value_inr && !expired ? `<span class="benefit-value${isVoucher ? ' voucher-value' : ''}">${fmt(o.estimated_value_inr)}</span>` : ''}
        </div>
      `;
      }).join('')}
    </div>
  `).join('');
}

function renderExclusionsSummary(cardId) {
  const ex = getExclusionsForCard(cardId);
  if (!ex.length) return '';

  const zeroReward = ex.filter(e => e.reward_factor === 0).map(e => e.category.replace(/_/g, ' '));
  const unknownReward = ex.filter(e => e.reward_factor === null || e.reward_factor === undefined).map(e => e.category.replace(/_/g, ' '));
  const hasExtraFee = ex.filter(e => e.extra_fee_percent).map(e => e.category.replace(/_/g, ' '));

  let html = '';
  if (zeroReward.length) html += `<div class="exclusion-line"><span class="exclusion-label">Zero rewards on:</span> ${zeroReward.join(', ')}</div>`;
  if (unknownReward.length) html += `<div class="exclusion-line"><span class="exclusion-label">Unconfirmed:</span> ${unknownReward.join(', ')}</div>`;
  if (hasExtraFee.length) html += `<div class="exclusion-line neg"><span class="exclusion-label">Extra fee applies:</span> ${hasExtraFee.join(', ')}</div>`;
  return html;
}

function getIssuerMeta(card) {
  const src = `${card.issuer || ''} ${card.name || ''}`.toLowerCase();
  if (src.includes('hdfc')) return { label: 'HDFC', cls: 'hdfc' };
  if (src.includes('axis')) return { label: 'AXIS', cls: 'axis' };
  if (src.includes('icici')) return { label: 'ICICI', cls: 'icici' };
  if (src.includes('sbi')) return { label: 'SBI', cls: 'sbi' };
  if (src.includes('amex') || src.includes('american express')) return { label: 'AMEX', cls: 'amex' };
  if (src.includes('hsbc')) return { label: 'HSBC', cls: 'hsbc' };
  if (src.includes('federal')) return { label: 'FEDERAL', cls: 'federal' };
  if (src.includes('indusind')) return { label: 'INDUSIND', cls: 'indusind' };
  return { label: (card.issuer || 'CARD').toUpperCase().slice(0, 10), cls: '' };
}

function renderHeaderCell(cardId, variant, y1) {
  const card = getCard(cardId);
  const issuer = getIssuerMeta(card);
  const warnings = [];
  if (y1.dataInsufficient) warnings.push('Base reward rate or point value not yet sourced for this card — reward figures below are incomplete, not zero-value.');
  if (y1.hasUnknownCategoryFactor) warnings.push('At least one spend category has an unconfirmed reward status for this card.');
  if (y1.isEstimate && !y1.dataInsufficient) warnings.push('Uses an estimated point value — verify against the card\'s current redemption rates before relying on this.');

  const baseRatePill = (!y1.dataInsufficient && card.base_reward_multiplier && card.base_point_value_inr)
    ? `<span class="rate-pill">Base ${(card.base_reward_multiplier * card.base_point_value_inr).toFixed(2)}%</span>`
    : '';
  const rewardTypePill = card.reward_type
    ? `<span class="rate-pill">${card.reward_type}</span>`
    : '';
  const applyMeta = getCardApplyMeta(card.id, 'compare_header', card.source_url);
  const headerCta = applyMeta.status === 'active' && applyMeta.url
    ? `<div class="apply-cta-row"><a class="apply-btn" href="${applyMeta.url}" target="_blank" rel="noopener noreferrer">${applyMeta.ctaLabel} ↗</a></div>`
    : (applyMeta.status === 'invite_only' || applyMeta.status === 'closed'
      ? `<div class="apply-cta-row"><span class="apply-badge-muted">${applyMeta.ctaLabel}</span></div>`
      : '');

  return `
    <div class="col-cell">
      <div class="card-badges-row">
        <span class="bank-pill ${issuer.cls}">${issuer.label}</span>
        ${rewardTypePill}
        ${baseRatePill}
      </div>
      <div class="result-title">
        <span>${card.name}${variant ? ' <span class="variant-tag">(' + variant.toUpperCase() + ')</span>' : ''}</span>
        ${y1.isEstimate ? '<span class="badge">ESTIMATE</span>' : ''}
      </div>
      ${card.eligibility_notes ? `<div class="eligibility-note">${card.eligibility_notes}</div>` : ''}
      ${headerCta}
      ${warnings.length ? `<div class="warning">${warnings.join(' ')}</div>` : ''}
    </div>
  `;
}

function renderBenefitsCell(cardId) {
  return `<div class="col-cell">${renderBenefitsList(cardId)}</div>`;
}

function renderExclusionsCell(cardId) {
  const summary = renderExclusionsSummary(cardId);
  return `<div class="col-cell">${summary || '<p class="empty-note">No exclusions logged for this card yet — verify before assuming none exist.</p>'}</div>`;
}

function renderRewardFormula(card, y1) {
  if (y1.dataInsufficient || !y1.categoryBreakdown.length) return '';
  const pointValue = card.base_point_value_inr;
  const lines = y1.categoryBreakdown
    .filter(c => c.amount > 0)
    .map(c => {
      const rate = c.rate ?? card.base_reward_multiplier;
      if (c.value === null) return `<div class="formula-line">${c.category.replace(/_/g, ' ')}: ${fmt(c.amount)} — reward status unconfirmed for this category</div>`;
      if (c.factor === 0) return `<div class="formula-line">${c.category.replace(/_/g, ' ')}: ${fmt(c.amount)} × 0% (excluded) = ₹0</div>`;
      const factorNote = c.factor !== 1 ? ` × ${c.factor} (partial rate)` : '';
      return `<div class="formula-line">${c.category.replace(/_/g, ' ')}: ${fmt(c.amount)} × ${rate}%${factorNote} × ₹${pointValue}/pt = ${fmt(c.value)}</div>`;
    });
  return lines.length ? `<div class="formula-box">${lines.join('')}</div>` : '';
}

function renderCardSources(card) {
  const candidates = [
    { label: 'Official Page ↗', url: card.source_url },
    { label: 'Fees MITC ↗', url: card.fees_mitc_url },
    { label: 'Rewards T&C ↗', url: card.rewards_mitc_url },
    { label: 'Redemption Portal ↗', url: card.redemption_browse_url }
  ];
  const seenUrls = new Set();
  const links = [];
  for (const item of candidates) {
    if (!item.url || typeof item.url !== 'string' || !item.url.startsWith('https://')) continue;
    if (seenUrls.has(item.url)) continue;
    seenUrls.add(item.url);
    const safeUrl = item.url.replace(/"/g, '&quot;');
    links.push(`<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${item.label}</a>`);
  }
  const verified = card.last_verified ? `<span>Verified ${card.last_verified}</span>` : '';
  if (!links.length && !verified) return '';
  return `<div class="card-sources">${links.join('')}${verified}</div>`;
}

function renderLedgerCell(cardId, variant, isWinnerY2) {
  const card = getCard(cardId);
  const ex = getExclusionsForCard(cardId);
  const off = getOffersForCard(cardId);
  const y1 = calculateNetValue(card, ex, off, state.spend, 1, variant, state.options);
  const y2 = calculateNetValue(card, ex, off, state.spend, 2, variant, state.options);

  const appliedOffersList = y1.appliedOffers.length
    ? '<div class="offers-list">' + y1.appliedOffers.map(o => `<div class="offer-line"><span>${o.description}</span><span>${fmt(o.value)}</span></div>`).join('') + '</div>'
    : '';

  const gstNote = (state.options.includeGst && card.fees_gst_inclusive === false) ? ' (incl. 18% GST)' : '';
  const returnPctY2 = y2.annualSpend > 0 && !y2.dataInsufficient
    ? ` (${((y2.netValue / y2.annualSpend) * 100).toFixed(2)}%)`
    : '';

  const applyMeta = getCardApplyMeta(card.id, isWinnerY2 ? 'compare_winner' : 'compare_ledger', card.source_url);
  const ledgerCta = isWinnerY2 && applyMeta.status === 'active' && applyMeta.url
    ? `<div class="apply-cta-row"><a class="apply-btn apply-btn-primary" href="${applyMeta.url}" target="_blank" rel="noopener noreferrer">${applyMeta.ctaLabel} ↗</a></div>`
    : '';

  return `
    <div class="col-cell${isWinnerY2 ? ' winner-cell' : ''}">
      <div class="result-title">
        <span>${card.name}</span>
        ${isWinnerY2 ? '<span class="winner-pill">BEST YR 2+</span>' : ''}
      </div>
      <div class="ledger-line"><span>Reward value</span><span>${y1.dataInsufficient ? 'n/a' : fmt(y1.rewardValue)}</span></div>
      ${renderRewardFormula(card, y1)}
      <div class="ledger-line"><span>Welcome / milestone offers (Yr 1)</span><span>${fmt(y1.offerValue)}</span></div>
      <div class="ledger-line"><span>Annual fee${gstNote} (Yr 1 / Yr 2+)</span><span class="neg">-${fmt(y1.fees.totalFees).slice(1)} / -${fmt(y2.fees.totalFees).slice(1)}</span></div>
      ${y1.extraCategoryFees > 0 ? `<div class="ledger-line"><span>Category convenience &amp; forex fees${gstNote}</span><span class="neg">-${fmt(y1.extraCategoryFees).slice(1)}</span></div>` : ''}
      <div class="ledger-line total"><span>Net, Year 1</span><span class="${y1.dataInsufficient ? '' : (y1.netValue >= 0 ? 'pos' : 'neg')}">${y1.dataInsufficient ? 'n/a (unverified base)' : fmt(y1.netValue)}</span></div>
      <div class="ledger-line total"><span>Net, Year 2+</span><span class="${y2.dataInsufficient ? '' : (y2.netValue >= 0 ? 'pos' : 'neg')}">${y2.dataInsufficient ? 'n/a (unverified base)' : `${fmt(y2.netValue)}${returnPctY2}`}</span></div>
      ${appliedOffersList}
      ${y1.voucherOfferCount > 0 ? `<div class="uncounted-note">+ ${y1.voucherOfferCount} voucher/conditional benefit${y1.voucherOfferCount > 1 ? 's' : ''} shown in "What you get" below, NOT counted here.</div>` : ''}
      ${y1.expiredOfferCount > 0 ? `<div class="uncounted-note">${y1.expiredOfferCount} vendor offer${y1.expiredOfferCount > 1 ? 's' : ''} marked EXPIRED and excluded.</div>` : ''}
      ${ledgerCta}
      ${renderCardSources(card)}
    </div>
  `;
}

function getTravelShare() {
  const basePlusTravel = (state.spend.general || 0) + (state.spend.travel || 0);
  return basePlusTravel > 0 ? (state.spend.travel || 0) / basePlusTravel : 0.3;
}

function buildSplitSpend(totalSpend) {
  const travelShare = getTravelShare();
  const travel = Math.round(totalSpend * travelShare);
  const general = totalSpend - travel;
  return { general, travel };
}

function getSlots() {
  return [
    { id: state.cardAId, variant: state.variantA },
    { id: state.cardBId, variant: state.variantB },
    { id: state.cardCId, variant: state.variantC }
  ].map(s => ({
    card: getCard(s.id),
    ex: getExclusionsForCard(s.id),
    off: getOffersForCard(s.id),
    variant: s.variant
  }));
}

function renderCrossoverStrip() {
  const tiers = [400000, 600000, 800000, 1000000];
  const slots = getSlots();
  const slotClasses = ['slot-a', 'slot-b', 'slot-c'];
  const slotColors = ['#059669', '#4f46e5', '#d97706'];

  dom.crossoverStrip.innerHTML = tiers.map(spend => {
    const split = buildSplitSpend(spend);
    const results = slots.map((s, idx) => ({
      name: s.card.name,
      slotCls: slotClasses[idx],
      slotColor: slotColors[idx],
      res: calculateNetValue(s.card, s.ex, s.off, split, 2, s.variant, state.options)
    })).filter(r => !r.res.dataInsufficient);

    if (!results.length) {
      return `<div class="crossover-card"><div class="crossover-spend">₹${spend.toLocaleString('en-IN')}/yr</div><div class="crossover-winner">n/a</div></div>`;
    }

    results.sort((a, b) => b.res.netValue - a.res.netValue);
    const best = results[0];
    const pct = ((best.res.netValue / spend) * 100).toFixed(2);
    return `
      <div class="crossover-card ${best.slotCls}">
        <div class="crossover-spend">₹${spend.toLocaleString('en-IN')}/yr (${Math.round(getTravelShare() * 100)}% Travel)</div>
        <div class="crossover-winner">${best.name}</div>
        <div class="crossover-val" style="color:${best.slotColor}">${fmt(best.res.netValue)} (${pct}%)</div>
      </div>
    `;
  }).join('');
}

function formatSpendCellTooltip(res, yearLabel) {
  if (res.dataInsufficient) {
    return `${yearLabel}: Base reward rate or point value not yet sourced (Click row to load)`;
  }
  const parts = [`Rewards ${fmt(res.rewardValue)}`];
  if (res.offerValue > 0) parts.push(`+ Offers ${fmt(res.offerValue)}`);
  if (res.fees.totalFees > 0) parts.push(`− Fee ${fmt(res.fees.totalFees)}`);
  if (res.extraCategoryFees > 0) parts.push(`− Category/Forex fees ${fmt(res.extraCategoryFees)}`);
  return `${yearLabel}: ${parts.join(' ')} = ${fmt(res.netValue)} (Click row to load)`;
}

function renderSpendTable() {
  const spendLevels = [400000, 600000, 800000, 1000000];
  const slots = getSlots();

  dom.tableHeadRow.innerHTML = `
    <th>Annual spend</th>
    ${slots.map(s => `<th>${s.card.name} — Yr 1</th><th>${s.card.name} — Yr 2+</th>`).join('')}
  `;

  const rows = spendLevels.map(spend => {
    const spendByCategory = buildSplitSpend(spend);
    const y1s = slots.map(s => calculateNetValue(s.card, s.ex, s.off, spendByCategory, 1, s.variant, state.options));
    const y2s = slots.map(s => calculateNetValue(s.card, s.ex, s.off, spendByCategory, 2, s.variant, state.options));

    const maxY1 = Math.max(...y1s.filter(r => !r.dataInsufficient).map(r => r.netValue));
    const maxY2 = Math.max(...y2s.filter(r => !r.dataInsufficient).map(r => r.netValue));

    const cells = slots.map((_, i) => `
      <td class="${!y1s[i].dataInsufficient && y1s[i].netValue === maxY1 ? 'better' : ''}" title="${formatSpendCellTooltip(y1s[i], 'Yr 1')}"><span class="cell-tip">${y1s[i].dataInsufficient ? 'n/a' : fmt(y1s[i].netValue)}</span></td>
      <td class="${!y2s[i].dataInsufficient && y2s[i].netValue === maxY2 ? 'better' : ''}" title="${formatSpendCellTooltip(y2s[i], 'Yr 2+')}"><span class="cell-tip">${y2s[i].dataInsufficient ? 'n/a' : fmt(y2s[i].netValue)}</span></td>
    `).join('');

    return `<tr class="clickable-row" data-spend="${spend}" title="Click to load ₹${spend.toLocaleString('en-IN')} (${Math.round(getTravelShare() * 100)}% travel) above">
      <td>₹${spend.toLocaleString('en-IN')}</td>
      ${cells}
    </tr>`;
  }).join('');

  dom.tableBody.innerHTML = rows;
}

function updateVariantVisibility(slot) {
  const cardId = slot === 'A' ? state.cardAId : (slot === 'B' ? state.cardBId : state.cardCId);
  const row = slot === 'A' ? dom.variantRowA : (slot === 'B' ? dom.variantRowB : dom.variantRowC);
  const select = slot === 'A' ? dom.variantSelectA : (slot === 'B' ? dom.variantSelectB : dom.variantSelectC);
  const card = getCard(cardId);
  const currentVariant = slot === 'A' ? state.variantA : (slot === 'B' ? state.variantB : state.variantC);

  if (card.variants && card.variants.length) {
    row.style.display = '';
    select.innerHTML = card.variants.map(v => `<option value="${v.network}">${v.network.toUpperCase()}</option>`).join('');
    const validExisting = card.variants.find(v => v.network === currentVariant);
    const chosen = validExisting ? currentVariant : card.variants[0].network;
    setVariant(slot, chosen);
    select.value = chosen;
  } else {
    row.style.display = 'none';
    setVariant(slot, null);
  }
}

function renderSpendChart() {
  const chartEl = document.getElementById('spendChart');
  if (!chartEl) return;

  const spendLevels = [400000, 600000, 800000, 1000000, 1500000];
  const slots = getSlots();
  const colors = ['#059669', '#4f46e5', '#d97706'];

  const series = slots.map((s, idx) => ({
    name: s.card.name,
    color: colors[idx],
    points: spendLevels.map(spend => {
      const res = calculateNetValue(s.card, s.ex, s.off, buildSplitSpend(spend), 2, s.variant, state.options);
      return res.dataInsufficient ? null : res.netValue;
    })
  }));

  const allVals = series.flatMap(s => s.points).filter(v => v !== null);
  if (!allVals.length) {
    chartEl.innerHTML = '<p class="empty-note">Chart unavailable — insufficient reward data for selected cards.</p>';
    return;
  }

  const minVal = Math.min(0, ...allVals);
  const maxVal = Math.max(1000, ...allVals);
  const range = (maxVal - minVal) || 1;
  const W = 720;
  const H = 170;
  const padL = 56;
  const padR = 24;
  const padT = 16;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xPos = i => padL + (i / (spendLevels.length - 1)) * plotW;
  const yPos = v => padT + ((maxVal - v) / range) * plotH;

  const gridLines = [0, 0.5, 1].map(t => {
    const val = minVal + t * range;
    const y = yPos(val);
    return `
      <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" fill="#64748b">${fmt(Math.round(val))}</text>
    `;
  }).join('');

  const xLabels = spendLevels.map((sp, i) => `
    <text x="${xPos(i).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#475569">₹${sp / 100000}L</text>
  `).join('');

  const linesSvg = series.map(s => {
    const valid = s.points.map((v, i) => (v === null ? null : { x: xPos(i), y: yPos(v), v })).filter(Boolean);
    if (!valid.length) return '';
    const d = valid.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const dots = valid.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="${s.color}" stroke="#ffffff" stroke-width="1.5"><title>${s.name}: ${fmt(p.v)}</title></circle>`).join('');
    return `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />${dots}`;
  }).join('');

  const legendHtml = series.map(s => `
    <span class="legend-item"><span class="slot-dot" style="background:${s.color}"></span>${s.name}</span>
  `).join('');

  chartEl.innerHTML = `
    <div class="chart-legend">${legendHtml}</div>
    <svg class="chart-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Year 2+ Net Value by Annual Spend">
      ${gridLines}
      ${xLabels}
      ${linesSvg}
    </svg>
  `;
}

export function render() {
  const slots = getSlots();
  const y1s = slots.map(s => calculateNetValue(s.card, s.ex, s.off, state.spend, 1, s.variant, state.options));
  const y2s = slots.map(s => calculateNetValue(s.card, s.ex, s.off, state.spend, 2, s.variant, state.options));
  const maxY2 = Math.max(...y2s.filter(r => !r.dataInsufficient).map(r => r.netValue));

  dom.headerRow.innerHTML = slots.map((s, i) => renderHeaderCell(s.card.id, s.variant, y1s[i])).join('');
  dom.benefitsRow.innerHTML = slots.map(s => renderBenefitsCell(s.card.id)).join('');
  dom.exclusionsRow.innerHTML = slots.map(s => renderExclusionsCell(s.card.id)).join('');
  dom.ledgerRow.innerHTML = slots.map((s, i) => renderLedgerCell(s.card.id, s.variant, !y2s[i].dataInsufficient && y2s[i].netValue === maxY2)).join('');

  renderCrossoverStrip();
  renderSpendChart();
  renderSpendTable();
  updateUrlFromState();
}

function syncSpendInputsFromState() {
  dom.spendGeneral.value = state.spend.general;
  dom.spendTravel.value = state.spend.travel;
  dom.spendRent.value = state.spend.rent;
  dom.spendFuel.value = state.spend.fuel;
  dom.spendUtility.value = state.spend.utility_bill_via_app;
  dom.spendInsurance.value = state.spend.insurance_premium;
  dom.spendInternational.value = state.spend.international_spend;
  dom.optIncludeGst.checked = state.options.includeGst;
  dom.optIncludeVouchers.checked = state.options.includeVouchers;
}

function getFilteredCards() {
  return cardProfiles.filter(c =>
    cardMatchesBucketFilter(c, state.bucketFilter) &&
    (state.activeTags.length === 0 || state.activeTags.some(tag => c.tags.includes(tag)))
  );
}

export function populateCardSelects() {
  const filtered = getFilteredCards();
  const listForOptions = [...(filtered.length ? filtered : cardProfiles)]
    .sort((a, b) => a.name.localeCompare(b.name));
  const options = listForOptions.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  dom.cardSelectA.innerHTML = options;
  dom.cardSelectB.innerHTML = options;
  dom.cardSelectC.innerHTML = options;

  const idsInList = listForOptions.map(c => c.id);
  if (!idsInList.includes(state.cardAId)) setCard('A', listForOptions[0].id);
  if (!idsInList.includes(state.cardBId) || state.cardBId === state.cardAId) {
    setCard('B', listForOptions[1] ? listForOptions[1].id : listForOptions[0].id);
  }
  if (!idsInList.includes(state.cardCId) || state.cardCId === state.cardAId || state.cardCId === state.cardBId) {
    const fallbackC = listForOptions.find(c => c.id !== state.cardAId && c.id !== state.cardBId) || listForOptions[0];
    setCard('C', fallbackC.id);
  }

  dom.cardSelectA.value = state.cardAId;
  dom.cardSelectB.value = state.cardBId;
  dom.cardSelectC.value = state.cardCId;
  updateVariantVisibility('A');
  updateVariantVisibility('B');
  updateVariantVisibility('C');
  syncSpendInputsFromState();
}

const ALL_TAGS = ['travel', 'lifestyle', 'lounge-access', 'shopping', 'forex', 'cashback', 'dining', 'fuel'];

export function renderFilters() {
  dom.bucketFilterRow.innerHTML = Object.entries(BUCKET_FILTER_LABELS).map(([value, label]) =>
    `<span class="filter-chip${state.bucketFilter === value ? ' active' : ''}" data-bucket="${value}">${label}</span>`
  ).join('');

  dom.tagFilterRow.innerHTML = ALL_TAGS.map(tag =>
    `<span class="filter-chip${state.activeTags.includes(tag) ? ' active' : ''}" data-tag="${tag}">${tag.replace(/-/g, ' ')}</span>`
  ).join('');
}

export function renderScenarios() {
  dom.scenarioRow.innerHTML = scenarios.map(s =>
    `<div class="scenario-card" data-scenario="${s.id}">
      <div class="scenario-card-label">${s.label}</div>
      <div class="scenario-card-desc">${s.description}</div>
    </div>`
  ).join('');
}

function applyScenario(scenarioId) {
  const scenario = scenarios.find(s => s.id === scenarioId);
  if (!scenario) return;

  state.bucketFilter = scenario.bucketFilter || 'all';
  state.activeTags = [...(scenario.tagFilter || [])];
  setSpend('travel', 0);
  Object.entries(scenario.spend).forEach(([category, amount]) => setSpend(category, amount));
  setCard('A', scenario.suggestedCardA);
  setCard('B', scenario.suggestedCardB);
  if (scenario.suggestedCardC) setCard('C', scenario.suggestedCardC);

  renderFilters();
  populateCardSelects();
  render();
}

export function attachEvents() {
  dom.cardSelectA.addEventListener('change', e => { setCard('A', e.target.value); updateVariantVisibility('A'); render(); });
  dom.cardSelectB.addEventListener('change', e => { setCard('B', e.target.value); updateVariantVisibility('B'); render(); });
  dom.cardSelectC.addEventListener('change', e => { setCard('C', e.target.value); updateVariantVisibility('C'); render(); });
  dom.variantSelectA.addEventListener('change', e => { setVariant('A', e.target.value); render(); });
  dom.variantSelectB.addEventListener('change', e => { setVariant('B', e.target.value); render(); });
  dom.variantSelectC.addEventListener('change', e => { setVariant('C', e.target.value); render(); });

  const spendFields = [
    ['spendGeneral', 'general'],
    ['spendTravel', 'travel'],
    ['spendRent', 'rent'],
    ['spendFuel', 'fuel'],
    ['spendUtility', 'utility_bill_via_app'],
    ['spendInsurance', 'insurance_premium'],
    ['spendInternational', 'international_spend']
  ];
  spendFields.forEach(([domKey, category]) => {
    dom[domKey].addEventListener('input', e => { setSpend(category, e.target.value); render(); });
  });

  dom.optIncludeGst.addEventListener('change', e => { setOption('includeGst', e.target.checked); render(); });
  dom.optIncludeVouchers.addEventListener('change', e => { setOption('includeVouchers', e.target.checked); render(); });

  dom.scenarioRow.addEventListener('click', e => {
    const card = e.target.closest('[data-scenario]');
    if (card) applyScenario(card.dataset.scenario);
  });

  dom.bucketFilterRow.addEventListener('click', e => {
    const chip = e.target.closest('[data-bucket]');
    if (!chip) return;
    setBucketFilter(chip.dataset.bucket);
    renderFilters();
    populateCardSelects();
    render();
  });

  dom.tagFilterRow.addEventListener('click', e => {
    const chip = e.target.closest('[data-tag]');
    if (!chip) return;
    toggleTag(chip.dataset.tag);
    renderFilters();
    populateCardSelects();
    render();
  });

  const applySplitSpend = totalSpend => {
    const split = buildSplitSpend(totalSpend);
    setSpend('general', split.general);
    setSpend('travel', split.travel);
    setSpend('rent', 0);
    setSpend('fuel', 0);
    setSpend('utility_bill_via_app', 0);
    setSpend('insurance_premium', 0);
    setSpend('international_spend', 0);
    syncSpendInputsFromState();
    render();
  };

  dom.presetTable.addEventListener('click', e => {
    const row = e.target.closest('[data-spend]');
    if (row) applySplitSpend(Number(row.dataset.spend));
  });

  document.querySelectorAll('[data-quick-spend]').forEach(btn => {
    btn.addEventListener('click', () => applySplitSpend(Number(btn.dataset.quickSpend)));
  });
}
