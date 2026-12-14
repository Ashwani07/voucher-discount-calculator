// cardCompareEntryAxisFlipkart.js
// One card, one file. Edit this file to update Flipkart Axis Bank Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "axis_flipkart",
  "slug": "axis-flipkart",
  "name": "Axis Bank Flipkart Credit Card",
  "issuer": "Axis Bank (co-brand: Flipkart)",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Mastercard",
  "network_tier": "mastercard_world",
  "eligibility_notes": "Standard Axis entry-level salaried/self-employed eligibility.",
  "tags": ["cashback", "shopping"],
  "joining_fee": 500,
  "annual_fee": 500,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 350000,
  "waiver_condition": "Annual fee ₹500 + GST waived on ₹3.5 Lakh annual spend.",
  "base_reward_multiplier": 1,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    { "category": "online_shopping", "rate_percent": 5.0, "label": "Flipkart & Cleartrip", "cap_note": "5% cashback on Flipkart & Cleartrip (4% on preferred partners like Swiggy/PVR/Uber)" },
    { "category": "offline_general", "rate_percent": 1.0, "label": "Offline Shopping / General", "cap_note": "1% unlimited statement cashback on other eligible spends" }
  ],
  "source_url": "https://www.axisbank.com/retail/cards/credit-card/flipkart-axisbank-credit-card",
  "last_verified": "2026-12-14",
  "notes": "5% cashback on Flipkart & Cleartrip, 4% on select preferred merchants, 1% elsewhere."
};

export const exclusions = [
  { "card_id": "axis_flipkart", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends excluded from cashback.", "source_clause": "Flipkart Axis T&C", "source_url": "https://www.axisbank.com/retail/cards/credit-card/flipkart-axisbank-credit-card" }
];

export const offers = [];
