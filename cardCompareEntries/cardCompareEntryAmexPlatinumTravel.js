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
    "domestic": { "visits": 8, "period": "year", "spend_gate_inr": 70000, "gate_period": "quarter", "note": "2 domestic visits/quarter gated on ₹70,000 spend in preceding quarter (Q4 2026) / ₹1,00,000 from Q1 2027" }
  },
  "category_rates": [
    { "category": "offline_general", "rate_percent": 0.8, "label": "Offline Shopping / General", "cap_note": "1 MR pt / ₹50 (~₹0.40/pt on Taj or ₹0.70+ on Marriott)" }
  ],
  "source_url": "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/",
  "last_verified": "2026-12-29",
  "notes": "Base earn: 1 MR pt / ₹50 (excluding fuel, insurance, utilities, cash). Milestones (2026 terms): 10,000 MR points at ₹4L annual spend + ₹20,000 Taj Stay e-gift card at ₹7L annual spend. Domestic lounge access (2/quarter) is gated on ₹70,000 spend in Q4 2026 (₹1,00,000 from Q1 2027)."
};

export const exclusions = [
  { "card_id": "amex_platinum_travel", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn base MR points.", "source_clause": "Amex Platinum Travel T&C", "source_url": "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/" }
];

export const offers = [
  { "card_id": "amex_platinum_travel", "offer_type": "other", "condition_type": "with_spend", "spend_threshold": 15000, "frequency": "per_booking", "cap_count": 1, "value_description": "Welcome benefit: 10,000 Membership Rewards points on spending ₹15,000 within 90 days.", "value_type": "points", "estimated_value_inr": 4000, "source_url": "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/" },
  { "card_id": "amex_platinum_travel", "offer_type": "other", "condition_type": "with_spend", "spend_threshold": 400000, "frequency": "yearly", "cap_count": 1, "value_description": "Annual milestone tier 1: 10,000 bonus Membership Rewards points on ₹4,00,000 annual spend.", "value_type": "points", "estimated_value_inr": 4000, "source_url": "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/" },
  { "card_id": "amex_platinum_travel", "offer_type": "other", "condition_type": "with_spend", "spend_threshold": 700000, "frequency": "yearly", "cap_count": 1, "value_description": "Annual milestone tier 2: ₹20,000 Taj Stay e-gift card on ₹7,00,000 annual spend.", "value_type": "voucher", "estimated_value_inr": 20000, "source_url": "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/" }
];
