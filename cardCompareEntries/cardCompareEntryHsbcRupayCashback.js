// cardCompareEntryHsbcRupayCashback.js
// One card, one file. Edit this file to update HSBC RuPay Cashback Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "hsbc_rupay_cashback",
  "slug": "hsbc-rupay-cashback",
  "name": "HSBC RuPay Cashback Credit Card",
  "issuer": "HSBC",
  "bucket": "entry",
  "card_type": "credit",
  "network": "RuPay",
  "network_tier": "rupay_select",
  "eligibility_notes": "Salaried/self-employed in serviceable HSBC India cities.",
  "tags": ["cashback", "dining", "upi", "lounge-access"],
  "joining_fee": 499,
  "annual_fee": 499,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Annual fee ₹499 + GST waived on ₹2,00,000 annual spend.",
  "base_reward_multiplier": 1.0,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 8, "period": "year", "spend_gate_inr": null, "gate_period": "quarter", "note": "Up to 2 domestic airport lounge visits/quarter (check HSBC T&Cs for spend criteria)" },
    "international": { "visits": 2, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "Complimentary international lounge visits/year (verify exact count on HSBC T&Cs)" }
  },
  "category_rates": [
    { "category": "dining_pos", "rate_percent": 10.0, "label": "Dining, Food Delivery & Groceries", "cap_note": "10% cashback on dining, food delivery & groceries; combined domestic cashback capped at ₹400/month" },
    { "category": "offline_general", "rate_percent": 1.0, "label": "UPI & All Other Eligible Spends", "cap_note": "1% cashback on UPI Scan & Pay and other spends (shares ₹400/month overall cap)" }
  ],
  "source_url": "https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/",
  "last_verified": "2026-12-30",
  "notes": "Best for: UPI + everyday dining/groceries on a low ₹499 fee. Cashback limit: ₹400/month total across all domestic categories (₹4,000/mo at 10%). Limitations: lower monthly cap than HSBC Live+ (₹400 vs ₹1,200); fuel, rent, wallet loads, and govt spends excluded."
};

export const exclusions = [
  { "card_id": "hsbc_rupay_cashback", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions do not earn cashback.", "source_clause": "HSBC RuPay Cashback T&C", "source_url": "https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/" },
  { "card_id": "hsbc_rupay_cashback", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero cashback and attract a 1% + GST fee.", "source_clause": "HSBC RuPay Cashback T&C", "source_url": "https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/" },
  { "card_id": "hsbc_rupay_cashback", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Wallet loads do not earn cashback.", "source_clause": "HSBC RuPay Cashback T&C", "source_url": "https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/" },
  { "card_id": "hsbc_rupay_cashback", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government payments do not earn cashback.", "source_clause": "HSBC RuPay Cashback T&C", "source_url": "https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/" }
];

export const offers = [];
