// cardCompareEntryKotakZen.js
// One card, one file. Edit this file to update Kotak Zen Signature Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "kotak_zen",
  "slug": "kotak-zen-signature",
  "name": "Kotak Zen Signature Credit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_signature",
  "eligibility_notes": "Standard salaried/self-employed eligibility.",
  "tags": ["shopping", "lifestyle", "lounge-access"],
  "joining_fee": 1500,
  "annual_fee": 1500,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 150000,
  "waiver_condition": "Annual fee ₹1,500 + GST waived on ₹1.5 Lakh annual spend.",
  "base_reward_multiplier": 3.33,
  "base_point_value_inr": 0.25,
  "base_is_estimate": 1,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 8, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "8 domestic airport lounge visits/year (2/quarter)" }
  },
  "category_rates": [
    { "category": "online_shopping", "rate_percent": 1.67, "label": "Shopping & Lifestyle", "cap_note": "10 Zen Points / ₹150 (~1.67% at ₹0.25/pt)" }
  ],
  "source_url": "https://www.kotak.bank.in/",
  "last_verified": "2026-12-14",
  "notes": "Mid-tier Visa Signature card: 5 Zen Points/₹150 base (~0.83%), 10 Zen Points/₹150 on shopping/lifestyle (~1.67%), and 2 domestic lounges/quarter."
};

export const exclusions = [
  { "card_id": "kotak_zen", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn Zen Points.", "source_clause": "Kotak Zen T&C", "source_url": "https://www.kotak.bank.in/" }
];

export const offers = [];
