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
      "category": "offline_general",
      "rate_percent": 0.66,
      "label": "Offline Shopping / General",
      "cap_note": "1 MR pt / ₹50 (~₹0.33–₹0.58/pt via 24K Gold Collection or Marriott)"
    }
  ],
  "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/",
  "last_verified": "2026-12-29",
  "notes": "Base earn: 1 MR pt / ₹50 (fuel, insurance, and utilities do not earn base points). Monthly milestone card: 1,000 bonus MR pts on 4 x ₹1,500+ txns/month + 1,000 bonus MR pts on ₹20,000 monthly spend (enrollment required)."
};

export const exclusions = [
  { "card_id": "amex_mrcc", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions do not earn base MR points.", "source_clause": "Amex MRCC T&C", "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/" },
  { "card_id": "amex_mrcc", "category": "insurance", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Insurance transactions do not earn base MR points.", "source_clause": "Amex MRCC T&C", "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/" },
  { "card_id": "amex_mrcc", "category": "utilities", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Utility transactions do not earn base MR points.", "source_clause": "Amex MRCC T&C", "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/" }
];

export const offers = [
  { "card_id": "amex_mrcc", "offer_type": "other", "condition_type": "flat", "spend_threshold": null, "frequency": "per_booking", "cap_count": 1, "value_description": "Welcome gift: 4,000 bonus Membership Rewards points on joining fee payment and eligible initial spend.", "value_type": "points", "estimated_value_inr": 1320, "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/" },
  { "card_id": "amex_mrcc", "offer_type": "other", "condition_type": "with_spend", "spend_threshold": 6000, "frequency": "monthly", "cap_count": 1, "value_description": "Monthly milestone 1: 1,000 bonus MR points on completing 4 transactions of ₹1,500+ in a calendar month.", "value_type": "points", "estimated_value_inr": 330, "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/" },
  { "card_id": "amex_mrcc", "offer_type": "other", "condition_type": "with_spend", "spend_threshold": 20000, "frequency": "monthly", "cap_count": 1, "value_description": "Monthly milestone 2: 1,000 bonus MR points on ₹20,000+ monthly spend (enrollment required).", "value_type": "points", "estimated_value_inr": 330, "source_url": "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/" }
];
