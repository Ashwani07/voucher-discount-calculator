// cardCompareEntryAxisPrivilege.js
// One card, one file. Edit this file to update Axis Bank Privilege Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "axis_privilege",
  "slug": "axis-privilege",
  "name": "Axis Bank Privilege Credit Card",
  "issuer": "Axis Bank",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_signature",
  "eligibility_notes": "Standard Axis Bank Privilege eligibility (often offered LTF).",
  "tags": ["travel", "lounge-access", "dining"],
  "joining_fee": 1500,
  "annual_fee": 1500,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 250000,
  "waiver_condition": "Annual fee ₹1,500 + GST waived on ₹2.5L/year spend (unless issued Lifetime Free).",
  "base_reward_multiplier": 5.0,
  "base_point_value_inr": 0.2,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 2, "period": "quarter", "spend_gate_inr": 50000, "gate_period": "quarter", "note": "2 domestic airport lounge visits/quarter (spend-gated at ₹50k in previous 3 months)" }
  },
  "category_rates": [
    {
      "category": "offline_general",
      "rate_percent": 1.0,
      "label": "Offline Shopping / General (Visa Backup)",
      "cap_note": "10 EDGE Reward pts / ₹200 (₹0.20/pt)"
    }
  ],
  "source_url": "https://www.axisbank.com/retail/cards/credit-card/privilege-credit-card",
  "last_verified": "2026-12-14",
  "notes": "Visa Signature network card; useful as a Visa backup for offline POS, Apple Pay (international/supported setups), and Axis bank instant discounts."
};

export const exclusions = [
  { "card_id": "axis_privilege", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions do not earn EDGE Reward points.", "source_clause": "Axis Bank EDGE Rewards T&C", "source_url": "https://www.axisbank.com/retail/cards/credit-card/privilege-credit-card" },
  { "card_id": "axis_privilege", "category": "rent", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Rent payments excluded from EDGE Rewards.", "source_clause": "Axis Bank EDGE Rewards T&C", "source_url": "https://www.axisbank.com/retail/cards/credit-card/privilege-credit-card" }
];

export const offers = [
  {
    "card_id": "axis_privilege",
    "offer_type": "dining",
    "condition_type": "with_spend",
    "spend_threshold": 2000,
    "frequency": "monthly",
    "cap_count": 2,
    "value_description": "EazyDiner / Axis Dining Delights: up to 15%–25% off at partner restaurants",
    "value_type": "voucher",
    "estimated_value_inr": 500,
    "source_url": "https://www.axisbank.com/retail/cards/credit-card/privilege-credit-card"
  }
];
