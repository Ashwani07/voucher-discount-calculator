// tests/walletCheatSheet.test.mjs
// Lightweight regression suite for credit/debit isolation, aliases,
// lounge gate states, fee resolution, forex deductions, and stale IDs.

import assert from 'node:assert/strict';
import { cardProfiles, debitCardProfiles, getExclusionsForCard } from '../js/cardCompareData.js';
import { calculateFees, calculateRewardValue } from '../js/cardCompareCalc.js';
import { buildWalletCheatSheet, formatCheatSheetText, resolveProfileId } from '../js/walletCheatSheetCalc.js';

// 1. Debit cards must never leak into credit cardProfiles
assert.equal(cardProfiles.some(c => c.card_type === 'debit'), false, 'Debit card leaked into credit cardProfiles');
assert.equal(debitCardProfiles.length, 4, 'Expected 4 debit card profiles');

// 2. All data.js aliases must resolve to valid credit cardProfiles
for (const raw of ['hdfc_infinia', 'icici_times', 'kotak_airplus', 'scapia', 'hsbc_visaplatinum', 'hsbc_travelone']) {
  const resolved = resolveProfileId(raw);
  assert.ok(cardProfiles.some(c => c.id === resolved), `Alias ${raw} -> ${resolved} did not resolve`);
}

// 3. Axis Atlas must use current_annual_fee (5000, or 5900 incl. 18% GST) in present calculations
const atlas = cardProfiles.find(c => c.id === 'axis_atlas');
assert.equal(calculateFees(atlas, 0, 2).annualFee, 5000);
assert.equal(calculateFees(atlas, 0, 2, { includeGst: true }).annualFee, 5900);

// 4. Forex markup must be deducted on international_spend when known (including Infinia 2%)
const regalia = cardProfiles.find(c => c.id === 'hdfc_regalia_gold');
const regaliaIntl = calculateRewardValue(regalia, getExclusionsForCard('hdfc_regalia_gold'), { international_spend: 100000 });
assert.equal(regaliaIntl.extraFees, 2000);

const infinia = cardProfiles.find(c => c.id === 'hdfc_infinia_metal');
assert.equal(infinia.forex_markup_percent, 2.0);
const infiniaIntl = calculateRewardValue(infinia, getExclusionsForCard('hdfc_infinia_metal'), { international_spend: 100000 });
assert.equal(infiniaIntl.hasUnknownPointValue, true);
assert.equal(infiniaIntl.extraFees, 2000);

const atlasIntl = calculateRewardValue(atlas, getExclusionsForCard('axis_atlas'), { international_spend: 100000 });
assert.equal(atlasIntl.extraFees, 3500);

const ixigo = cardProfiles.find(c => c.id === 'au_ixigo');
const ixigoIntl = calculateRewardValue(ixigo, getExclusionsForCard('au_ixigo'), { international_spend: 100000 });
assert.equal(ixigoIntl.extraFees, 0);

// 5. Stale debit IDs must NOT pollute unmatchedCreditCards or totalSelected
const sheet = buildWalletCheatSheet(
  ['hdfc_infinia', 'hdfc_infinia', null, 'axis_atlas', 'scapia', 'voucher_only_card', 'nonexistent_credit'],
  ['debit_sbi_platinum_visa', 'debit_kotak_811_metal', 'nonexistent_debit'],
  [
    { id: 'hdfc_infinia', name: 'HDFC Infinia' },
    { id: 'voucher_only_card', name: 'Voucher Only Card' }
  ]
);
assert.equal(sheet.matchedCards.length, 5);
assert.equal(sheet.unmatchedCreditCards.length, 2);
assert.equal(sheet.unmatchedCreditCards.filter(c => !c.stale).length, 1);
assert.equal(sheet.unmatchedCreditCards.filter(c => c.stale).length, 1);
assert.equal(sheet.unmatchedDebitCards.length, 1);
assert.equal(sheet.unmatchedDebitCards[0].kind, 'debit');
assert.equal(sheet.totalSelected, 6); // 5 matched + 1 valid voucher-only credit card

// 6. Lounge gates: zero first, spend second, unknown (null) last
const domLounges = sheet.lounges.domestic;
assert.equal(domLounges[0].cardId, 'debit_kotak_811_metal');
assert.equal(domLounges[0].gateStatus, 'zero');
assert.equal(domLounges[domLounges.length - 1].cardId, 'debit_sbi_platinum_visa');
assert.equal(domLounges[domLounges.length - 1].gateStatus, 'unknown');

// 7. Infinia + Scapia appear in international_forex with mixed_info sortMode
const forex = sheet.categories.find(c => c.id === 'international_forex');
assert.ok(forex);
assert.equal(forex.sortMode, 'mixed_info');
assert.equal(forex.items[0].badge, '0% Markup');
assert.equal(forex.items[1].badge, '2% Markup');

const txt = formatCheatSheetText(sheet);
assert.ok(txt.includes('[Verify spend gate]'));

// 8. Regalia Gold must reflect 1.625% effective rate (2.5 * 0.65), not 2.5%
const regaliaSheet = buildWalletCheatSheet(['hdfc_regalia_gold'], []);
const offline = regaliaSheet.categories.find(c => c.id === 'offline_general');
assert.equal(offline.items[0].ratePercent, 1.625);
assert.equal(offline.items[0].badge, '1.625%');

console.log('All wallet & cardCompare regression tests passed!');
