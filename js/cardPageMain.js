// js/cardPageMain.js
// Single-card detail page (/card/<slug>).
// Layout order:
//   1. Hero Summary Bar (3-second snapshot + 4 stat tiles)
//   2. Where It Shines ("Earn More Here")
//   3. Perks, Milestones & Lounge Access
//   4. Watch Out For ("Excluded & Capped Categories")
//   5. Fees & Eligibility
//   6. References (verified official links + last_verified)

import { allCardProfiles, getExclusionsForCard, getOffersForCard } from './cardCompareData.js';
import { getCardApplyMeta } from './affiliateConfig.js';

const CATEGORY_LABELS = {
  general: 'General / Retail',
  offline_general: 'Offline Shopping / General',
  online_shopping: 'Online Shopping',
  dining_pos: 'Dining, Food & Groceries',
  dining_zomato: 'Dining Out',
  swiggy: 'Swiggy / Instamart / Dineout',
  travel: 'Travel & Airlines',
  fuel: 'Fuel',
  rent: 'Rent Payments',
  wallet_load: 'Wallet Loads',
  government_payment: 'Government Payments',
  insurance: 'Insurance',
  insurance_premium: 'Insurance Premiums',
  education: 'Education',
  utilities: 'Utilities',
  utility_bill_via_app: 'Utility Bills (via App)',
  utilities_nps: 'Utilities / Tax / NPS',
  gold_jewellery: 'Gold & Jewellery',
  cash_advance: 'Cash Advance',
  international_spend: 'International / Forex'
};

let routes = {};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanUserText(str) {
  let s = String(str ?? '').trim();
  if (!s) return '';
  // Strip internal research/audit prefixes & commentary
  s = s.replace(/^(?:CONFIRMED|RESOLVED|UNVERIFIED)(?:\s*\([^)]*\))?(?:\s+via\s+[^:]+)?\s*[:—-]\s*/i, '');
  s = s.replace(/^VENDOR OFFER\s*\([^)]*\)\s*:\s*/i, 'SmartBuy Partner Offer: ');
  s = s.replace(/^CONFLICT BETWEEN[^:]+:\s*/i, 'Note: ');
  s = s.replace(/^IMPORTANT CHANNEL CAVEAT[^:]*:\s*/i, '');
  s = s.replace(/\s*—\s*(?:a\s+data-entry\s+gap|not\s+a\s+research\s+gap|worth\s+(?:noting|surfacing|adding|a\s+comparison)|explicit\s+in\s+the\s+Agreement|this\s+is\s+the\s+most-penalized|unlike\s+Times\s+Black|not\s+in\s+the\s+short\s+list|don't\s+conflate|two\s+separate\s+facts|same\s+gap-close)[^.]*\.?/gi, '.');
  s = s.replace(/\b(?:New category[^.]*\.|Three different cards[^.]*\.|Do not resolve this[^.]*\.|Both mechanisms confirmed[^.]*\.|This was already sourced[^.]*\.|This cap is LOWER[^.]*\.|Separately, a 1% fuel surcharge WAIVER applies[^.]*\.|Standard cash advance fee terms apply[^.]*\.)/gi, '');
  s = s.replace(/\s*\([^)]*(?:not yet cross-checked|filed under wallet_load|see offers array|same reversal policy|gap-close)[^)]*\)/gi, '');
  s = s.replace(/\b(?:CONFIRMED|also CONFIRMED)\b/g, 'confirmed');
  return s.replace(/\s+/g, ' ').replace(/\.\s*\./g, '.').trim();
}

function formatKeyText(str) {
  const cleaned = cleanUserText(str);
  let html = escapeHtml(cleaned);
  // Bold lead-in label before first colon (e.g. "Welcome benefit:", "Quarterly milestone:")
  html = html.replace(/^([A-Za-z0-9 &/+()-]{2,36}:)\s*/, '<strong>$1</strong> ');
  // Bold currency amounts (₹5,000, ₹1.5L, ₹1 Lakh), percentages (2.5%, 10X), and frequencies
  html = html.replace(/(₹\s?[\d,.]+(?:\s?(?:Lakh|Lakhs|Cr|Crore|L|K))?(?:\/(?:month|mo|quarter|qtr|year|yr|cycle|transaction|booking))?|\b\d+(?:\.\d+)?%|\b\d+X\b)/gi, '<strong>$1</strong>');
  return html;
}

function buildHeroSummary(card, baseStat, feeStat) {
  const raw = cleanUserText(card.notes || '');
  // If notes look like internal research logs, synthesize a crisp 1-2 sentence summary
  const looksInternal = /BOTH prior conflicts|PRODUCT DECISION|I confirmed|rgc2\.pdf|partial render|genuine gap|taxonomy/i.test(raw);
  if (!raw || looksInternal || raw.length > 220) {
    const parts = [];
    if (baseStat.main !== 'Unverified') {
      parts.push(`Earns ${baseStat.main} base rewards`);
    }
    if (card.travel_reward_multiplier && card.base_point_value_inr) {
      const tPct = (Number(card.travel_reward_multiplier) * Number(card.base_point_value_inr)).toFixed(2).replace(/\.00$/, '');
      parts.push(`up to ${tPct}% on travel`);
    }
    if (feeStat.main === '₹0') {
      parts.push('lifetime-free annual fee');
    } else if (feeStat.main !== 'N/A') {
      parts.push(`${feeStat.main} annual fee`);
    }
    if (card.forex_markup_percent !== null && card.forex_markup_percent !== undefined) {
      parts.push(`${card.forex_markup_percent}% forex markup`);
    }
    return parts.length ? parts.join(' · ') + '.' : '';
  }
  return raw;
}

function slugFromUrl() {
  const match = window.location.pathname.match(/\/card\/([a-z0-9-]+)\/?$/);
  if (match) return match[1];
  return new URLSearchParams(window.location.search).get('card');
}

function formatInr(val) {
  if (val === null || val === undefined) return 'N/A';
  return '₹' + Number(val).toLocaleString('en-IN');
}

function formatCategoryLabel(cat) {
  if (CATEGORY_LABELS[cat]) return CATEGORY_LABELS[cat];
  return String(cat || '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function formatBaseRate(card) {
  if (card.base_reward_multiplier === null || card.base_reward_multiplier === undefined || card.base_point_value_inr === null || card.base_point_value_inr === undefined) {
    return { main: 'Unverified', sub: 'Base rate or point value not sourced' };
  }
  const pct = (Number(card.base_reward_multiplier) * Number(card.base_point_value_inr)).toFixed(2) + '%';
  return {
    main: pct,
    sub: card.base_is_estimate ? 'Estimated base earn' : 'Effective base earn'
  };
}

function formatFeeStat(card) {
  const fee = card.current_annual_fee ?? card.annual_fee;
  if (fee === null || fee === undefined) return { main: 'N/A', sub: '' };
  const gstNote = fee === 0 ? 'Lifetime free' : (card.fees_gst_inclusive ? 'incl. GST' : '+ GST');
  const waiver = card.waiver_spend_threshold ? `Waived at ${formatInr(card.waiver_spend_threshold)}/yr` : gstNote;
  return { main: fee === 0 ? '₹0' : formatInr(fee), sub: waiver };
}

function formatLoungeStat(card) {
  const dom = card.lounge?.domestic;
  const intl = card.lounge?.international;
  if (!dom && !intl) return { main: 'None', sub: 'No complimentary lounge' };
  const parts = [];
  if (dom?.visits) {
    parts.push(dom.visits >= 99 ? 'Unlimited Dom' : `${dom.visits} Dom/${dom.period || 'yr'}`);
  }
  if (intl?.visits) {
    parts.push(intl.visits >= 99 ? 'Unlimited Intl' : `${intl.visits} Intl/${intl.period || 'yr'}`);
  }
  return {
    main: parts.join(' · ') || 'Included',
    sub: dom?.spend_gate_inr ? `Spend gate: ${formatInr(dom.spend_gate_inr)}/${dom.gate_period || 'qtr'}` : 'No spend gate noted'
  };
}

function collectReferences(card, exclusions, offers) {
  const refs = [];
  const seen = new Set();
  const addRef = (label, url) => {
    if (!url || !/^https?:\/\//i.test(url) || seen.has(url)) return;
    seen.add(url);
    refs.push({ label, url });
  };

  addRef('Official Product Page', card.source_url);
  addRef('Fees & Charges Page', card.fees_and_charges_page_url);
  addRef('Card MITC / Revision Terms', card.fees_mitc_url);
  addRef('Rewards Terms & Conditions', card.rewards_mitc_url);
  addRef('Redemption Portal', card.redemption_browse_url);
  exclusions.forEach(e => addRef(e.source_clause || `${formatCategoryLabel(e.category)} Terms`, e.source_url));
  offers.forEach(o => addRef(o.source_clause || 'Offer / Milestone Terms', o.source_url));
  return refs;
}

function renderCard(card) {
  const root = document.getElementById('cardPageRoot');
  const exclusions = getExclusionsForCard(card.id);
  const offers = getOffersForCard(card.id);

  document.title = `${card.name} — Rewards, Caps & Exclusions | VouchWise`;

  const baseStat = formatBaseRate(card);
  const feeStat = formatFeeStat(card);
  const loungeStat = formatLoungeStat(card);
  const forexMain = card.forex_markup_percent !== null && card.forex_markup_percent !== undefined
    ? `${card.forex_markup_percent}%`
    : 'N/A';
  const forexSub = card.forex_markup_percent === 0 ? 'Zero forex markup' : (card.forex_markup_percent ? '+ GST on foreign spend' : '');

  const isStaticServer = window.location.port === '8000' || window.location.pathname.endsWith('.html');
  const applyMeta = getCardApplyMeta(card.id, 'card_page', card.source_url);
  const isClosed = applyMeta.status === 'closed' || applyMeta.status === 'invite_only';
  const mappedApplyUrl = routes[`/out/apply-${card.slug}`];
  const applyRoute = isClosed
    ? '#'
    : (mappedApplyUrl
      ? (isStaticServer ? mappedApplyUrl : `/out/apply-${card.slug}`)
      : (applyMeta.url || card.source_url || '#'));
  const applyActionHtml = isClosed
    ? `<span class="btn btn-disabled">${escapeHtml(applyMeta.ctaLabel)}</span>`
    : (applyRoute !== '#'
      ? `<a class="btn btn-secondary" href="${escapeHtml(applyRoute)}" target="_blank" rel="noopener noreferrer">Official Page / Apply &#8599;</a>`
      : '');
  const comparePartner = allCardProfiles.find(c => c.id !== card.id && c.card_type !== 'debit');
  const compareHref = isStaticServer
    ? '/compare.html'
    : (comparePartner ? `/compare/${card.slug}-vs-${comparePartner.slug}` : '/compare.html');

  const tagsHtml = (card.tags || []).slice(0, 4).map(t => `<span class="pill">${escapeHtml(t)}</span>`).join('');
  const heroSummary = buildHeroSummary(card, baseStat, feeStat);
  const hasMilesTransfer = (card.tags || []).includes('airmiles')
    || Boolean(card.point_value_options && Object.keys(card.point_value_options).some(k => k.includes('airmiles')));
  const milesHref = isStaticServer ? './miles.html' : '/miles.html';
  const milesLineHtml = hasMilesTransfer
    ? `<p class="hero-summary" style="margin-top:8px;">Points transfer to airline &amp; hotel partners — <a href="${milesHref}" style="color:var(--good,#059669);font-weight:600;text-decoration:none;">see program guide &amp; burn rules &rarr;</a></p>`
    : '';

  // Section 2: Where It Shines
  const rates = Array.isArray(card.category_rates) ? card.category_rates : [];
  let earnHtml = rates.map(r => {
    const isNeutral = r.category === 'offline_general' || Number(r.rate_percent) === 0;
    return `
      <div class="earn-item${isNeutral ? ' base' : ''}">
        <div class="earn-rate">${Number(r.rate_percent).toFixed(2).replace(/\.00$/, '')}%</div>
        <div class="earn-label">${escapeHtml(r.label || formatCategoryLabel(r.category))}</div>
        <div class="earn-note">${formatKeyText(r.cap_note || '')}</div>
      </div>
    `;
  }).join('');

  if (!earnHtml) {
    earnHtml = `
      <div class="earn-item base">
        <div class="earn-rate">${escapeHtml(baseStat.main)}</div>
        <div class="earn-label">Base Retail Spend</div>
        <div class="earn-note">${escapeHtml(baseStat.sub)}</div>
      </div>
    `;
    if (card.travel_reward_multiplier && card.base_point_value_inr) {
      const travelPct = (Number(card.travel_reward_multiplier) * Number(card.base_point_value_inr)).toFixed(2).replace(/\.00$/, '') + '%';
      earnHtml = `
        <div class="earn-item">
          <div class="earn-rate">${escapeHtml(travelPct)}</div>
          <div class="earn-label">Travel / Accelerated Spends</div>
          <div class="earn-note">${formatKeyText(`${card.travel_reward_multiplier} pts/₹100 (valued at ₹${card.base_point_value_inr}/pt)`)}</div>
        </div>
      ` + earnHtml;
    }
  }

  // Section 3: Perks, Milestones & Lounge Access (deduplicate lounge lines)
  const offerLounges = offers.filter(o => o.offer_type === 'lounge').map(o => cleanUserText(o.value_description));
  const loungeItems = [...offerLounges];
  if (!loungeItems.length) {
    if (card.lounge?.domestic?.note) loungeItems.push(cleanUserText(card.lounge.domestic.note));
    if (card.lounge?.international?.note) loungeItems.push(cleanUserText(card.lounge.international.note));
  }

  const milestoneOffers = offers.filter(o => o.offer_type !== 'lounge');

  // Section 4: Watch Out For (Exclusions)
  const exclRows = exclusions.map(e => {
    const isZero = Number(e.reward_factor) === 0;
    const rateBadge = isZero
      ? `<span class="badge-excl">0% Excluded</span>`
      : `<span class="badge-warn">${Number(e.reward_factor) * 100}% Factor</span>`;
    const feeText = e.extra_fee_percent ? `${e.extra_fee_percent}% + GST` : '—';
    return `
      <tr>
        <td><strong>${escapeHtml(formatCategoryLabel(e.category))}</strong></td>
        <td>${rateBadge}</td>
        <td>${escapeHtml(feeText)}</td>
        <td>${formatKeyText(e.notes || e.source_clause || '')}</td>
      </tr>
    `;
  }).join('');

  // Section 6: References
  const refs = collectReferences(card, exclusions, offers);

  root.innerHTML = `
    <section class="hero-card">
      <div class="hero-top">
        <div>
          <div class="hero-meta">
            <span class="pill pill-emerald">${escapeHtml(card.issuer)}</span>
            ${card.network ? `<span class="pill">${escapeHtml(card.network)}</span>` : ''}
            ${tagsHtml}
          </div>
          <h1 class="hero-title">${escapeHtml(card.name)}</h1>
          ${heroSummary ? `<p class="hero-summary">${formatKeyText(heroSummary)}</p>` : ''}
          ${milesLineHtml}
        </div>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${escapeHtml(compareHref)}">Compare with another card &rarr;</a>
          ${applyActionHtml}
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat-tile">
          <div class="stat-label">Base Reward Rate</div>
          <div class="stat-value">${escapeHtml(baseStat.main)}</div>
          <div class="stat-sub">${escapeHtml(baseStat.sub)}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-label">Annual Fee</div>
          <div class="stat-value">${escapeHtml(feeStat.main)}</div>
          <div class="stat-sub">${escapeHtml(feeStat.sub)}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-label">Forex Markup</div>
          <div class="stat-value">${escapeHtml(forexMain)}</div>
          <div class="stat-sub">${escapeHtml(forexSub)}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-label">Lounge Access</div>
          <div class="stat-value">${escapeHtml(loungeStat.main)}</div>
          <div class="stat-sub">${escapeHtml(loungeStat.sub)}</div>
        </div>
      </div>
    </section>

    <section class="section-card">
      <h2 class="section-title">Where It Shines (Earn More Here)</h2>
      <div class="earn-list">${earnHtml}</div>
    </section>

    <section class="section-card">
      <h2 class="section-title">Perks, Milestones &amp; Lounge Access</h2>
      <div class="two-col">
        <div class="sub-box">
          <h3>Airport Lounges</h3>
          ${loungeItems.length
            ? `<ul class="clean-list">${loungeItems.map(item => `<li>${formatKeyText(item)}</li>`).join('')}</ul>`
            : `<p class="empty-note">No complimentary lounge access documented.</p>`}
        </div>
        <div class="sub-box">
          <h3>Milestones &amp; Other Benefits</h3>
          ${milestoneOffers.length
            ? `<ul class="clean-list">${milestoneOffers.map(o => `<li>${formatKeyText(o.value_description)}</li>`).join('')}</ul>`
            : `<p class="empty-note">No separate milestone or bonus offers documented.</p>`}
        </div>
      </div>
    </section>

    <section class="section-card">
      <h2 class="section-title">Watch Out For (Excluded &amp; Capped Categories)</h2>
      ${exclRows
        ? `<table class="excl-table">
            <thead>
              <tr><th>Category</th><th>Reward</th><th>Extra Fee</th><th>Terms Note</th></tr>
            </thead>
            <tbody>${exclRows}</tbody>
          </table>`
        : `<p class="empty-note">No category exclusions recorded for this card yet.</p>`}
    </section>

    <section class="section-card">
      <h2 class="section-title">Fees &amp; Eligibility</h2>
      <div class="two-col">
        <div class="sub-box">
          <h3>Fee Structure</h3>
          <ul class="clean-list">
            <li><strong>Joining Fee:</strong> ${escapeHtml(formatInr(card.joining_fee))} ${card.joining_fee ? (card.fees_gst_inclusive ? '(incl. GST)' : '+ GST') : ''}</li>
            <li><strong>Annual Fee:</strong> ${escapeHtml(formatInr(card.current_annual_fee ?? card.annual_fee))} ${(card.current_annual_fee ?? card.annual_fee) ? (card.fees_gst_inclusive ? '(incl. GST)' : '+ GST') : ''}</li>
            ${card.waiver_condition ? `<li><strong>Waiver:</strong> ${escapeHtml(card.waiver_condition)}</li>` : ''}
          </ul>
        </div>
        <div class="sub-box">
          <h3>Eligibility</h3>
          <p class="empty-note">${escapeHtml(card.eligibility_notes || 'Check issuer website for latest income and city eligibility.')}</p>
        </div>
      </div>
    </section>

    <section class="section-card">
      <h2 class="section-title">References</h2>
      ${refs.length
        ? `<ul class="ref-list">${refs.map(r => `<li><strong>${escapeHtml(r.label)}:</strong> <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.url)}</a></li>`).join('')}</ul>`
        : `<p class="empty-note">No external reference URLs listed.</p>`}
      ${card.last_verified ? `<p class="verified-stamp">Last verified: ${escapeHtml(card.last_verified)}</p>` : ''}
    </section>
  `;
}

async function init() {
  try {
    const res = await fetch('/routes.json');
    if (res.ok) routes = await res.json();
  } catch (_) {
    routes = {};
  }

  const cards = [...allCardProfiles].sort((a, b) => a.name.localeCompare(b.name));
  const switcher = document.getElementById('cardSwitcher');
  const slug = slugFromUrl() || 'hsbc-live-plus';
  const activeCard = cards.find(c => c.slug === slug) || cards[0];

  if (switcher) {
    switcher.innerHTML = cards.map(c =>
      `<option value="${escapeHtml(c.slug)}"${c.id === activeCard.id ? ' selected' : ''}>${escapeHtml(c.name)}</option>`
    ).join('');
    switcher.addEventListener('change', () => {
      const nextSlug = switcher.value;
      const nextCard = cards.find(c => c.slug === nextSlug);
      if (!nextCard) return;
      const isStaticServer = window.location.port === '8000' || window.location.pathname.endsWith('.html');
      const nextUrl = isStaticServer ? `/card.html?card=${nextSlug}` : `/card/${nextSlug}`;
      history.pushState(null, '', nextUrl);
      renderCard(nextCard);
    });
  }

  window.addEventListener('popstate', () => {
    const s = slugFromUrl();
    const match = cards.find(c => c.slug === s);
    if (match) {
      if (switcher) switcher.value = match.slug;
      renderCard(match);
    }
  });

  if (activeCard) renderCard(activeCard);
}

init();
