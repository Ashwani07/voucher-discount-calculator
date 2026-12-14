// cardCompareEntryDebitAxisEDebit.js
// Debit card entry for wallet.html & card comparison.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "debit_axis_e_debit",
  "slug": "debit-axis-e-debit",
  "name": "Axis Bank E-Debit / Liberty Visa Platinum",
  "issuer": "Axis Bank",
  "bucket": "entry",
  "card_type": "debit",
  "verification_status": "unverified",
  "network": "Visa",
  "network_tier": "visa_platinum",
  "eligibility_notes": "Axis Bank digital / savings account holders.",
  "tags": ["shopping", "dining"],
  "joining_fee": 0,
  "annual_fee": 0,
  "fees_gst_inclusive": true,
  "waiver_spend_threshold": null,
  "waiver_condition": "Virtual E-Debit card carries zero annual fee on eligible Axis accounts.",
  "base_reward_multiplier": 0,
  "base_point_value_inr": 0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [],
  "source_url": "https://www.axisbank.com/retail/cards/debit-card",
  "last_verified": "2026-12-14",
  "notes": "App-only virtual debit card with BookMyShow BOGO up to ₹200 (1x/month) and Visa Platinum tap-to-pay/retail promos."
};

export const exclusions = [];

export const offers = [
  {
    "card_id": "debit_axis_e_debit",
    "offer_type": "movies",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": 1,
    "value_description": "BookMyShow BOGO: Buy 1 Get 1 free up to ₹200, 1x/month",
    "estimated_value_inr": 200,
    "source_url": "https://www.axisbank.com/retail/cards/debit-card"
  }
];
