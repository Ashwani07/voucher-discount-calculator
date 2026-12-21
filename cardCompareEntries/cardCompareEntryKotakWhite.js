// cardCompareEntryKotakWhite.js
// One card, one file. Edit this file to update Kotak White Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "kotak_white",
  "slug": "kotak-white",
  "name": "Kotak White Credit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_signature",
  "eligibility_notes": "Higher-income salaried/self-employed or Privy League customers.",
  "tags": ["lifestyle", "lounge-access"],
  "joining_fee": 3000,
  "annual_fee": 3000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 500000,
  "waiver_condition": "Annual fee ₹3,000 + GST waived on ₹5 Lakh annual spend.",
  "base_reward_multiplier": 0,
  "base_point_value_inr": 1,
  "base_is_estimate": 1,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 8, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "Complimentary domestic airport lounge visits (2/quarter)" }
  },
  "category_rates": [
    { "category": "offline_general", "rate_percent": 1.5, "label": "Milestone White Pass Value", "cap_note": "No base points; ~1.5%–2% effective via annual milestone White Pass vouchers" }
  ],
  "source_url": "https://www.kotak.bank.in/",
  "last_verified": "2026-12-14",
  "notes": "Milestone-driven card: earns White Pass luxury/travel vouchers at ₹2L, ₹4L, ₹6L, ₹9L, ₹12L annual spend instead of per-transaction base points."
};

export const exclusions = [
  { "card_id": "kotak_white", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends are excluded from White Pass milestones and fee-waiver calculations.", "source_clause": "Kotak White T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_white", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments are excluded from White Pass milestones and attract a 1% + GST fee.", "source_clause": "Kotak White T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_white", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Wallet loads (MCC 6540) are excluded from White Pass milestones and fee waivers.", "source_clause": "Kotak White T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_white", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends are excluded from White Pass milestones and fee waivers.", "source_clause": "Kotak White T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_white", "category": "utilities", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Utility spends are excluded from White Pass milestones.", "source_clause": "Kotak White T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_white", "category": "education", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Education spends are excluded from White Pass milestones.", "source_clause": "Kotak White T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_white", "category": "insurance", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Insurance spends are excluded from White Pass milestones.", "source_clause": "Kotak White T&C", "source_url": "https://www.kotak.bank.in/" }
];
export const offers = [];
