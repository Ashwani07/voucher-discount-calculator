// cardCompareEntryAxisCashback.js
// One card, one file. Edit this file to update Axis Bank Cashback Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "axis_cashback",
  "slug": "axis-cashback",
  "name": "Axis Bank Cashback Credit Card",
  "issuer": "Axis Bank",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "standard",
  "eligibility_notes": "Standard Axis Bank salaried/self-employed eligibility.",
  "tags": ["cashback", "shopping"],
  "joining_fee": 1000,
  "annual_fee": 1000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 400000,
  "waiver_condition": "Annual fee ₹1,000 + GST waived on ₹4,00,000 annual spend.",
  "base_reward_multiplier": 0.75,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    { "category": "online_shopping", "rate_percent": 7.0, "label": "Online Spends (Tiered 2% / 5% / 7%)", "cap_note": "2% up to ₹5k/mo (max ₹100) · 5% on ₹5,001–₹40k/mo (max ₹1,750) · 7% above ₹40k/mo; total online cashback capped at ₹4,000/month" },
    { "category": "utilities", "rate_percent": 0.5, "label": "Utility Bill Payments", "cap_note": "0.5% cashback on utilities capped at ₹100/statement month" },
    { "category": "offline_general", "rate_percent": 0.75, "label": "Offline & Travel Spends", "cap_note": "0.75% unlimited cashback on offline & travel spends" }
  ],
  "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-cashback-credit-card",
  "last_verified": "2026-12-30",
  "notes": "Best for: High-volume monthly online shopping (>₹40,000/mo unlocks the 7% slab). Cashback limits: ₹4,000/month cap on accelerated online cashback; ₹100/month cap on utilities (0.5%). Limitations: Spends under ₹5k/mo earn only 2%; no airport lounge access; ₹4L/yr fee waiver is higher than SBI Cashback (₹2L/yr)."
};

export const exclusions = [
  { "card_id": "axis_cashback", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn cashback.", "source_clause": "Axis Cashback T&C", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-cashback-credit-card" },
  { "card_id": "axis_cashback", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero cashback and attract a 1% + GST surcharge.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-cashback-credit-card" },
  { "card_id": "axis_cashback", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Wallet loads earn zero cashback and may attract a 1% + GST fee.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-cashback-credit-card" },
  { "card_id": "axis_cashback", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends earn zero cashback.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-cashback-credit-card" }
];

export const offers = [
  { "card_id": "axis_cashback", "offer_type": "other", "condition_type": "flat", "spend_threshold": null, "frequency": "per_booking", "cap_count": 1, "value_description": "Welcome benefit: 5,000 EDGE Reward points (worth ₹1,000) on first transaction within 30 days.", "value_type": "points", "estimated_value_inr": 1000, "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-cashback-credit-card" }
];
