// cardCompareEntryKotakCashbackPlus.js
// One card, one file. Edit this file to update Kotak Cashback+ Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "kotak_cashback_plus",
  "slug": "kotak-cashback-plus",
  "name": "Kotak Cashback+ Credit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Visa / RuPay",
  "network_tier": "standard",
  "eligibility_notes": "Standard Kotak Mahindra Bank salaried/self-employed eligibility.",
  "tags": ["cashback", "dining", "fuel", "shopping"],
  "joining_fee": 750,
  "annual_fee": 750,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Annual fee ₹750 + GST waived on ₹2,00,000 annual spend.",
  "base_reward_multiplier": 0.5,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    { "category": "dining_pos", "rate_percent": 5.0, "label": "Online Grocery, Food Delivery & OTT", "cap_note": "5% cashback on online grocery, food delivery, entertainment & OTT (shares ₹750/month cap with 3% fuel)" },
    { "category": "fuel", "rate_percent": 3.0, "label": "Fuel Spends", "cap_note": "3% back on fuel + surcharge waiver (shares ₹750/month cap with 5% categories)" },
    { "category": "offline_general", "rate_percent": 0.5, "label": "All Other Eligible Spends (Incl. UPI)", "cap_note": "0.5% unlimited cashback on other eligible spends" }
  ],
  "source_url": "https://www.kotak.bank.in/",
  "last_verified": "2026-12-30",
  "notes": "Best for: Online groceries, food delivery, OTT subscriptions & fuel on a ₹750 fee card. Cashback limit: ₹750/month combined cap across 5% and 3% categories. Limitations: 0.5% base rate is lower than SBI Cashback/Axis ACE; no airport lounge access; rent, wallet loads, and govt spends excluded."
};

export const exclusions = [
  { "card_id": "kotak_cashback_plus", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero cashback and attract a 1% + GST fee.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_cashback_plus", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Wallet loads earn zero cashback and may attract a 1% + GST fee.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_cashback_plus", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends earn zero cashback.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" }
];

export const offers = [];
