// cardCompareEntryAmexPlatinumTravel.js
// One card, one file. Edit this file to update American Express Platinum Travel Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "amex_platinum_travel",
  "slug": "amex-platinum-travel",
  "name": "Amex Platinum Travel Credit Card",
  "issuer": "American Express",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Amex",
  "network_tier": "amex",
  "eligibility_notes": "New applications currently paused by American Express India. Historical criteria: salaried/self-employed ≥₹6L/year in serviceable cities.",
  "tags": ["travel", "airmiles", "lounge-access", "milestone"],
  "joining_fee": 5000,
  "annual_fee": 5000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": null,
  "waiver_condition": "No spend-based fee waiver; milestone MR points & ₹10,000 Taj Stay voucher at ₹4L annual spend offset the fee.",
  "base_reward_multiplier": 2.0,
  "base_point_value_inr": 0.4,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 8, "period": "year", "spend_gate_inr": 0, "gate_period": null, "note": "8 complimentary domestic airport lounge visits/year (2/quarter)" }
  },
  "category_rates": [
    { "category": "utilities_nps", "rate_percent": 4.8, "label": "₹4L Annual Milestone Spends (Incl. Tax/Insurance/NPS)", "cap_note": "48,000 total MR pts + ₹10,000 Taj voucher on ₹4L/year spend" },
    { "category": "offline_general", "rate_percent": 0.8, "label": "Offline Shopping / General", "cap_note": "1 MR pt / ₹50 (~₹0.40/pt on Taj or ₹0.70+ on Marriott)" }
  ],
  "source_url": "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/",
  "last_verified": "2026-12-14",
  "notes": "Milestone powerhouse at ₹4L/year: 15,000 bonus MR at ₹1.9L + 25,000 bonus MR + ₹10,000 Taj Stay voucher at ₹4L (48,000 total MR pts)."
};

export const exclusions = [
  { "card_id": "amex_platinum_travel", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn base MR points.", "source_clause": "Amex Platinum Travel T&C", "source_url": "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/" }
];

export const offers = [];
