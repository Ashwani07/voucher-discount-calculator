// cardCompareEntryHsbcLivePlus.js
// One card, one file. Edit this file to update HSBC Live+ Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "hsbc_liveplus",
  "slug": "hsbc-live-plus",
  "name": "HSBC Live+ Credit Card",
  "issuer": "HSBC",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_platinum",
  "eligibility_notes": "Salaried ≥₹4L/year; serviceable HSBC cities only.",
  "tags": ["cashback", "dining", "lounge-access"],
  "joining_fee": 999,
  "annual_fee": 999,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Annual fee ₹999 + GST waived on ₹2 Lakh annual spend.",
  "base_reward_multiplier": 1.5,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 4, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "4 complimentary domestic airport lounge visits/year (1/quarter)" }
  },
  "category_rates": [
    { "category": "dining_pos", "rate_percent": 10.0, "label": "Dining, Food Delivery & Groceries", "cap_note": "10% cashback across dining, food delivery & groceries capped at ₹1,200/month (up to ₹12,000 spend/month)" },
    { "category": "offline_general", "rate_percent": 1.5, "label": "Offline Shopping / General", "cap_note": "1.5% unlimited cashback on other eligible spends" }
  ],
  "source_url": "https://www.hsbc.co.in/credit-cards/products/live-plus/",
  "fees_and_charges_page_url": "https://www.hsbc.bank.in/credit-cards/products/live-plus/",
  "last_verified": "2026-12-21",
  "notes": "10% cashback on dining, food delivery, and groceries (capped at ₹1,200/billing cycle, i.e. ₹12,000 spend/month); 1.5% unlimited cashback elsewhere. Verified against official HSBC India Live+ product page."
};

export const exclusions = [
  { "card_id": "hsbc_liveplus", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends excluded from cashback.", "source_clause": "HSBC Live+ T&C", "source_url": "https://www.hsbc.co.in/credit-cards/products/live-plus/" }
];

export const offers = [];
