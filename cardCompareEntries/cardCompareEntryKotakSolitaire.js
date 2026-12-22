// cardCompareEntryKotakSolitaire.js
// One card, one file. Edit this file to update Kotak Solitaire Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "kotak_solitaire",
  "slug": "kotak-solitaire",
  "name": "Kotak Solitaire Credit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "premier-gated",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_signature",
  "eligibility_notes": "Invite-only / Kotak Solitaire wealth banking relationship.",
  "tags": ["travel", "forex", "lounge-access", "airmiles"],
  "joining_fee": 25000,
  "annual_fee": 25000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": null,
  "waiver_condition": "Relationship / Solitaire program fee terms apply (₹25,000 + GST standard tier).",
  "base_reward_multiplier": 3,
  "travel_reward_multiplier": 10,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 0,
  "lounge": {
    "domestic": { "visits": 99, "period": "year", "spend_gate_inr": 0, "gate_period": null, "note": "Unlimited domestic airport lounge access" },
    "international": { "visits": 99, "period": "year", "spend_gate_inr": 0, "gate_period": null, "note": "Unlimited international airport lounge access" }
  },
  "category_rates": [
    { "category": "international_forex", "rate_percent": 3.0, "label": "International / Forex (0%)", "cap_note": "0% forex markup + 3% base Air Miles" },
    { "category": "flights_hotels", "rate_percent": 10.0, "label": "Flights / Hotels (Kotak Unbox)", "cap_note": "Up to 10 Air Miles / ₹100 on Kotak Unbox travel" }
  ],
  "source_url": "https://www.kotak.bank.in/",
  "last_verified": "2026-12-14",
  "notes": "Flagship relationship card with 0% forex markup, unlimited domestic/international lounges, and 3% base Air Miles (10% on Kotak Unbox travel)."
};

export const exclusions = [
  { "card_id": "kotak_solitaire", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn Air Miles.", "source_clause": "Kotak Solitaire T&C", "source_url": "https://www.kotak.bank.in/" }
];

export const offers = [];
