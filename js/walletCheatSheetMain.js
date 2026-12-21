// js/walletCheatSheetMain.js
// Controller for wallet.html: syncs credit cards with `walletCardIds` (shared
// with index.html), manages `walletDebitCardIds`, and renders the purely
// data-driven cheat sheet.

import { cards as catalogCards } from './data.js';
import { escapeHtml, groupCardsByBank } from './utils.js';
import {
  buildWalletCheatSheet,
  formatCheatSheetText,
  getDebitCardProfiles,
  normalizeIdList
} from './walletCheatSheetCalc.js';

const CREDIT_KEY = 'walletCardIds';
const DEBIT_KEY = 'walletDebitCardIds';
const WALLET_MAX_CARDS = 10;

function loadIds(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || '[]');
    return normalizeIdList(parsed);
  } catch {
    return [];
  }
}

function saveIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(normalizeIdList(ids)));
  } catch (err) {
    console.warn(`Could not persist ${key} to localStorage.`, err);
  }
}

const el = {
  summaryText: document.getElementById('walletSummaryText'),
  toggleSelectorBtn: document.getElementById('toggleSelectorBtn'),
  selectorPanel: document.getElementById('selectorPanel'),
  creditSelectorGrid: document.getElementById('creditSelectorGrid'),
  debitSelectorGrid: document.getElementById('debitSelectorGrid'),
  creditLimitNotice: document.getElementById('creditLimitNotice'),
  copyBtn: document.getElementById('copyCheatSheetBtn'),
  printBtn: document.getElementById('printCheatSheetBtn'),
  emptyState: document.getElementById('emptyState'),
  sheetContent: document.getElementById('sheetContent'),
  unmatchedBanner: document.getElementById('unmatchedBanner'),
  categoriesGrid: document.getElementById('categoriesGrid'),
  loungesSection: document.getElementById('loungesSection'),
  loungesGrid: document.getElementById('loungesGrid'),
  feeTargetsSection: document.getElementById('feeTargetsSection'),
  feeTargetsGrid: document.getElementById('feeTargetsGrid'),
  networkPerksSection: document.getElementById('networkPerksSection'),
  networkPerksGrid: document.getElementById('networkPerksGrid'),
  walletGapsSection: document.getElementById('walletGapsSection'),
  walletGapsGrid: document.getElementById('walletGapsGrid')
};

let currentSheet = null;
let selectorOpen = false;

function renderSelectors(creditIds, debitIds) {
  // Credit cards grouped by bank (from data.js catalog, matching index.html)
  const groups = groupCardsByBank(catalogCards);
  el.creditSelectorGrid.innerHTML = Object.entries(groups).map(([bank, bankCards]) => {
    const checkboxes = bankCards.map(c => {
      const checked = creditIds.includes(c.id) ? 'checked' : '';
      return `
        <label class="card-check">
          <input type="checkbox" data-kind="credit" value="${escapeHtml(c.id)}" ${checked}>
          <span>${escapeHtml(c.name)}</span>
        </label>`;
    }).join('');
    return `
      <div class="bank-group">
        <div class="bank-group-title">${escapeHtml(bank)}</div>
        <div class="bank-group-list">${checkboxes}</div>
      </div>`;
  }).join('');

  // Debit cards (from cardCompareEntries with card_type: 'debit')
  const debitCards = getDebitCardProfiles();
  el.debitSelectorGrid.innerHTML = debitCards.map(c => {
    const checked = debitIds.includes(c.id) ? 'checked' : '';
    return `
      <label class="card-check">
        <input type="checkbox" data-kind="debit" value="${escapeHtml(c.id)}" ${checked}>
        <span>${escapeHtml(c.name)}</span>
      </label>`;
  }).join('');
}

function renderCategories(categories) {
  if (!categories.length) {
    el.categoriesGrid.innerHTML = '<p class="muted-note">No category rates or offers found for the currently selected cards.</p>';
    return;
  }

  el.categoriesGrid.innerHTML = categories.map(cat => {
    const isUnordered = cat.sortMode === 'mixed_info';
    const rows = cat.items.map((item, idx) => `
      <li class="rank-row">
        <span class="rank-num">${isUnordered ? '•' : idx + 1}</span>
        <div class="rank-main">
          <div class="rank-head">
            <span class="rank-card">${escapeHtml(item.cardName)}</span>
            <span class="type-pill ${item.cardType === 'Debit' ? 'pill-debit' : 'pill-credit'}">${item.cardType}</span>
            ${item.unverified ? '<span class="unverified-pill" title="Verify exact rate &amp; caps against issuer T&amp;C">Verify T&amp;C</span>' : ''}
            <span class="rate-badge">${escapeHtml(item.badge)}</span>
          </div>
          ${item.detail ? `<p class="rank-detail">${escapeHtml(item.detail)}</p>` : ''}
        </div>
      </li>`).join('');

    return `
      <article class="sheet-card">
        <h3 class="sheet-card-title"><span>${cat.icon}</span> ${escapeHtml(cat.title)}</h3>
        <ol class="rank-list">${rows}</ol>
      </article>`;
  }).join('');
}

function renderLounges(lounges) {
  const groups = [
    { title: 'Domestic Airport Lounges', items: lounges.domestic },
    { title: 'Railway Lounges', items: lounges.railway },
    { title: 'International Lounges', items: lounges.international }
  ].filter(g => g.items.length > 0);

  if (!groups.length) {
    el.loungesSection.classList.add('hidden');
    return;
  }

  el.loungesSection.classList.remove('hidden');
  el.loungesGrid.innerHTML = groups.map(group => {
    const rows = group.items.map(item => {
      let gate = '<span class="gate-pill gate-unknown">Verify requirement</span>';
      if (item.gateStatus === 'zero') {
        gate = '<span class="gate-pill gate-free">Zero spend gate</span>';
      } else if (item.gateStatus === 'spend') {
        gate = `<span class="gate-pill gate-spend">Spend ₹${item.spend_gate_inr.toLocaleString('en-IN')}/${escapeHtml(item.gate_period || 'qtr')}</span>`;
      }
      return `
        <div class="lounge-row">
          <div class="rank-head">
            <span class="rank-card">${escapeHtml(item.cardName)}</span>
            <span class="type-pill ${item.cardType === 'Debit' ? 'pill-debit' : 'pill-credit'}">${item.cardType}</span>
            ${gate}
          </div>
          <p class="rank-detail">${escapeHtml(item.note || `${item.visits} visits / ${item.period}`)}</p>
        </div>`;
    }).join('');
    return `
      <article class="sheet-card">
        <h3 class="sheet-card-title">${escapeHtml(group.title)}</h3>
        <div class="lounge-list">${rows}</div>
      </article>`;
  }).join('');
}

function renderFeeTargets(feeTargets) {
  const { paid, ltf } = feeTargets;
  if (!paid.length && !ltf.length) {
    el.feeTargetsSection.classList.add('hidden');
    return;
  }

  el.feeTargetsSection.classList.remove('hidden');
  const paidCardsHtml = paid.map(item => {
    const waiverText = item.waiverThreshold
      ? `Fee waiver at ₹${item.waiverThreshold.toLocaleString('en-IN')}/year`
      : item.waiverCondition;
    const tags = item.highlights.map(h => `<span class="mini-tag">${escapeHtml(h)}</span>`).join('');
    return `
      <article class="sheet-card">
        <div class="rank-head">
          <h3 class="sheet-card-title" style="margin:0;">${escapeHtml(item.cardName)}</h3>
          <span class="fee-pill">${escapeHtml(item.feeLabel)}</span>
        </div>
        <p class="rank-detail" style="margin-top:8px;">${escapeHtml(waiverText)}</p>
        ${tags ? `<div class="mini-tags">${tags}</div>` : ''}
      </article>`;
  }).join('');

  const ltfHtml = ltf.length ? `
    <article class="sheet-card sheet-card-ltf">
      <h3 class="sheet-card-title">Lifetime Free / Zero-Fee Selected</h3>
      <div class="mini-tags">
        ${ltf.map(c => `<span class="ltf-pill">${escapeHtml(c.cardName)}</span>`).join('')}
      </div>
    </article>` : '';

  el.feeTargetsGrid.innerHTML = paidCardsHtml + ltfHtml;
}

function renderNetworkPerks(networkPerks) {
  if (!networkPerks.length) {
    el.networkPerksSection.classList.add('hidden');
    return;
  }

  el.networkPerksSection.classList.remove('hidden');
  el.networkPerksGrid.innerHTML = networkPerks.map(np => `
    <article class="sheet-card">
      <div class="rank-head">
        <h3 class="sheet-card-title" style="margin:0;">${escapeHtml(np.label)}</h3>
        <a class="source-link" href="${escapeHtml(np.checkUrl)}" target="_blank" rel="noopener">Official perks ↗</a>
      </div>
      <p class="unlocked-by">Unlocked by: ${escapeHtml(np.cards.join(', '))}</p>
      <ul class="perk-list">
        ${np.perks.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
      </ul>
    </article>`).join('');
}

function renderAll() {
  const creditIds = loadIds(CREDIT_KEY);
  const debitIds = loadIds(DEBIT_KEY);

  renderSelectors(creditIds, debitIds);
  currentSheet = buildWalletCheatSheet(creditIds, debitIds, catalogCards);

  const voucherOnlyCredits = currentSheet.unmatchedCreditCards.filter(c => !c.stale);
  const staleEntries = [
    ...currentSheet.unmatchedCreditCards.filter(c => c.stale),
    ...currentSheet.unmatchedDebitCards
  ];

  const validCreditCount = currentSheet.matchedCards.filter(c => c.card_type !== 'debit').length + voucherOnlyCredits.length;
  const validDebitCount = currentSheet.matchedCards.filter(c => c.card_type === 'debit').length;
  el.summaryText.textContent = `${validCreditCount} credit card${validCreditCount === 1 ? '' : 's'} (synced with Voucher Calculator) • ${validDebitCount} debit card${validDebitCount === 1 ? '' : 's'}`;

  if (currentSheet.totalSelected === 0 && staleEntries.length === 0) {
    el.emptyState.classList.remove('hidden');
    el.sheetContent.classList.add('hidden');
    el.copyBtn.disabled = true;
    return;
  }

  el.emptyState.classList.add('hidden');
  el.sheetContent.classList.remove('hidden');
  el.copyBtn.disabled = currentSheet.matchedCards.length === 0;

  const bannerParts = [];
  if (voucherOnlyCredits.length > 0) {
    bannerParts.push(`Basic voucher-only profile (category/lounge rules not yet added): ${voucherOnlyCredits.map(c => c.name).join(', ')}`);
  }
  if (staleEntries.length > 0) {
    bannerParts.push(`Unrecognized saved card ID(s): ${staleEntries.map(c => c.id).join(', ')}`);
  }

  if (bannerParts.length > 0) {
    el.unmatchedBanner.textContent = bannerParts.join(' • ');
    el.unmatchedBanner.classList.remove('hidden');
  } else {
    el.unmatchedBanner.classList.add('hidden');
  }

  renderCategories(currentSheet.categories);
  renderLounges(currentSheet.lounges);
  renderFeeTargets(currentSheet.feeTargets);
  renderNetworkPerks(currentSheet.networkPerks);
  renderWalletGaps(currentSheet.gaps);
}

function renderWalletGaps(gaps) {
  if (!el.walletGapsSection || !el.walletGapsGrid) return;
  if (!gaps || !gaps.length) {
    el.walletGapsSection.classList.add('hidden');
    return;
  }
  el.walletGapsSection.classList.remove('hidden');
  el.walletGapsGrid.innerHTML = gaps.map(g => `
    <article class="gap-card">
      <div class="rank-head">
        <span>${g.icon}</span>
        <span class="rank-card">${escapeHtml(g.title)}</span>
        <span class="rate-badge">${escapeHtml(g.badge)}</span>
      </div>
      <p class="rank-detail">${escapeHtml(g.reason)}</p>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:auto;">
        <span class="muted-note">Suggested: <strong>${escapeHtml(g.cardName)}</strong></span>
        <a class="gap-cta" href="${escapeHtml(g.applyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(g.ctaLabel)} ↗</a>
      </div>
    </article>`).join('');
}

el.toggleSelectorBtn.addEventListener('click', () => {
  selectorOpen = !selectorOpen;
  el.selectorPanel.classList.toggle('hidden', !selectorOpen);
  el.toggleSelectorBtn.textContent = selectorOpen ? 'Done Selecting' : 'Edit Selected Cards';
});

el.selectorPanel.addEventListener('change', event => {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || input.type !== 'checkbox') return;

  const kind = input.getAttribute('data-kind');
  const cardId = input.value;

  if (kind === 'credit') {
    const creditIds = loadIds(CREDIT_KEY);
    if (input.checked) {
      if (creditIds.length >= WALLET_MAX_CARDS) {
        input.checked = false;
        el.creditLimitNotice.textContent = `Max ${WALLET_MAX_CARDS} credit cards in wallet (shared with Voucher Calculator). Uncheck one first.`;
        el.creditLimitNotice.classList.remove('hidden');
        return;
      }
      el.creditLimitNotice.classList.add('hidden');
      if (!creditIds.includes(cardId)) creditIds.push(cardId);
    } else {
      el.creditLimitNotice.classList.add('hidden');
      const idx = creditIds.indexOf(cardId);
      if (idx !== -1) creditIds.splice(idx, 1);
    }
    saveIds(CREDIT_KEY, creditIds);
  } else if (kind === 'debit') {
    const debitIds = loadIds(DEBIT_KEY);
    if (input.checked) {
      if (!debitIds.includes(cardId)) debitIds.push(cardId);
    } else {
      const idx = debitIds.indexOf(cardId);
      if (idx !== -1) debitIds.splice(idx, 1);
    }
    saveIds(DEBIT_KEY, debitIds);
  }

  renderAll();
});

el.copyBtn.addEventListener('click', async () => {
  if (!currentSheet) return;
  const text = formatCheatSheetText(currentSheet);
  try {
    await navigator.clipboard.writeText(text);
    const prev = el.copyBtn.textContent;
    el.copyBtn.textContent = 'Copied!';
    setTimeout(() => { el.copyBtn.textContent = prev; }, 1800);
  } catch {
    alert('Could not copy automatically. Use Print or select text manually.');
  }
});

el.printBtn.addEventListener('click', () => window.print());

// Sync if user edits walletCardIds in another tab (e.g. index.html)
window.addEventListener('storage', event => {
  if (event.key === CREDIT_KEY || event.key === DEBIT_KEY) {
    renderAll();
  }
});

renderAll();
