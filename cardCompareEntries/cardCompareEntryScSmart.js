// cardCompareEntryScSmart.js
// One card, one file. Edit this file to update Standard Chartered Smart Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "sc_smart",
  "slug": "standard-chartered-smart",
  "name": "Standard Chartered Smart Credit Card",
  "issuer": "Standard Chartered",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "standard",
  "eligibility_notes": "Salaried/self-employed in serviceable Standard Chartered cities.",
  "tags": ["cashback", "shopping", "utilities"],
  "joining_fee": 499,
  "annual_fee": 499,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 120000,
  "waiver_condition": "Annual fee ₹499 + GST waived on ₹1,20,000 spend in the preceding anniversary year.",
  "base_reward_multiplier": 1.0,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    { "category": "online_shopping", "rate_percent": 2.0, "label": "All Online Spends (Incl. Utilities)", "cap_note": "2% cashback on all online spends (capped at ₹1,000/month = ₹50,000 spend)" },
    { "category": "offline_general", "rate_percent": 1.0, "label": "Offline & Other Spends", "cap_note": "1% cashback on offline spends (capped at ₹500/month = ₹50,000 spend)" }
  ],
  "source_url": "https://www.sc.com/in/credit-cards/smart-credit-card/",
  "last_verified": "2026-12-30",
  "notes": "Best for: Flat 2% on all online spends (including online utilities & telecom) on a ₹499 fee card. Cashback limits: ₹1,000/month on online spends + ₹500/month on offline spends (₹1,500/mo total). Limitations: No airport lounge access; fuel transactions earn zero cashback; 3.5% + GST forex markup."
};

export const exclusions = [
  { "card_id": "sc_smart", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions do not earn cashback.", "source_clause": "Standard Chartered Smart Credit Card T&C", "source_url": "https://www.sc.com/in/credit-cards/smart-credit-card/" }
];

export const offers = [];
