// cardCompareEntryIciciAmazon.js
// One card, one file. Edit this file to update Amazon Pay ICICI Bank Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "icici_amazon",
  "slug": "icici-amazon-pay",
  "name": "Amazon Pay ICICI Bank Credit Card",
  "issuer": "ICICI Bank (co-brand: Amazon)",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_platinum",
  "eligibility_notes": "Open-market co-branded card; instant digital approval for eligible Amazon accounts.",
  "tags": ["cashback", "shopping"],
  "joining_fee": 0,
  "annual_fee": 0,
  "fees_gst_inclusive": true,
  "waiver_spend_threshold": null,
  "waiver_condition": "Lifetime free — ₹0 joining and ₹0 annual fee.",
  "base_reward_multiplier": 1,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    { "category": "online_shopping", "rate_percent": 5.0, "label": "Amazon.in (Prime)", "cap_note": "5% unlimited Amazon Pay cashback for Prime members (3% non-Prime; 2% on Amazon Pay bills/gift cards)" },
    { "category": "offline_general", "rate_percent": 1.0, "label": "Offline Shopping / General", "cap_note": "1% unlimited Amazon Pay cashback" }
  ],
  "source_url": "https://www.icicibank.com/personal-banking/cards/credit-card/amazon-pay-credit-card",
  "last_verified": "2026-12-14",
  "notes": "Lifetime free cashback card: 5% on Amazon.in for Prime (3% non-Prime), 2% on Amazon Pay partner/bill spends, 1% elsewhere. Usually excluded from ICICI instant bank sale discounts."
};

export const exclusions = [
  { "card_id": "icici_amazon", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "No cashback on fuel spends (1% fuel surcharge waiver applies).", "source_clause": "Amazon Pay ICICI T&C", "source_url": "https://www.icicibank.com/personal-banking/cards/credit-card/amazon-pay-credit-card" }
];

export const offers = [];
