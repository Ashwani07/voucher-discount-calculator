// cardCompareEntryAmexMrcc.js
// One card, one file. Edit this file to update American Express Membership Rewards Credit Card (MRCC).
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "amex_mrcc",
  "slug": "amex-mrcc",
  "name": "Amex Membership Rewards Credit Card",
  "issuer": "American Express",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Amex",
  "network_tier": "amex",
  "eligibility_notes": "New applications currently paused by American Express India. Historical criteria: salaried/self-employed ≥₹6L/year in serviceable cities.",
  "tags": ["lifestyle", "shopping", "airmiles"],
  "joining_fee": 1000,
  "annual_fee": 4500,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 150000,
  "waiver_condition": "100% renewal fee waiver on ₹1.5 Lakh annual spend (50% waiver on ₹90,000).",
  "base_reward_multiplier": 2.0,
  "base_point_value_inr": 0.33,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    {
      "category": "utilities_nps",
      "rate_percent": 6.6,
      "label": "Utilities / Insurance / NPS",
      "cap_note": "Milestone sweet spot: 4 x ₹1,500 txns/mo = 1,000 bonus MR pts (+ 1,000 bonus pts on ₹20k/mo)"
    },
    {
      "category": "offline_general",
      "rate_percent": 0.66,
      "label": "Offline Shopping / General",
      "cap_note": "1 MR pt / ₹50 (~₹0.33–₹0.58/pt via 24K Gold Collection or Marriott)"
    }
  ],
  "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/",
  "last_verified": "2026-12-14",
  "notes": "Key milestone card: 1,000 bonus MR points per calendar month on 4 transactions of ₹1,500+ each (utilities, insurance, NPS, Amazon Pay vouchers). Additional 1,000 bonus MR points on ₹20,000 monthly spend (enrollment required)."
};

export const exclusions = [
  { "card_id": "amex_mrcc", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions do not earn base MR points.", "source_clause": "Amex MRCC T&C", "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/" }
];

export const offers = [];
