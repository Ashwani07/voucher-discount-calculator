// cardCompareEntryAirtelAxis.js
// One card, one file. Edit this file to update Airtel Axis Bank Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "axis_airtel",
  "slug": "airtel-axis",
  "name": "Airtel Axis Bank Credit Card",
  "issuer": "Axis Bank",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Mastercard / RuPay",
  "network_tier": "standard",
  "eligibility_notes": "Standard Axis Bank salaried/self-employed eligibility; Airtel Thanks app required for bill cashback.",
  "tags": ["cashback", "utilities", "dining", "lounge-access"],
  "joining_fee": 500,
  "annual_fee": 500,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Annual fee ₹500 + GST waived on ₹2,00,000 annual spend.",
  "base_reward_multiplier": 1.0,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 4, "period": "year", "spend_gate_inr": 50000, "gate_period": "quarter", "note": "4 domestic airport lounge visits/year, gated on ₹50,000 spend in the preceding 3 calendar months" }
  },
  "category_rates": [
    { "category": "utilities", "rate_percent": 25.0, "label": "Airtel Bills (via Airtel Thanks)", "cap_note": "25% cashback on Airtel mobile, broadband, Wi-Fi & DTH via Airtel Thanks (cap ₹250/month)" },
    { "category": "utility_bill_via_app", "rate_percent": 10.0, "label": "Utility Bills (via Airtel Thanks)", "cap_note": "10% cashback on electricity, water & gas via Airtel Thanks (cap ₹250/month)" },
    { "category": "dining_pos", "rate_percent": 10.0, "label": "Swiggy, Zomato & BigBasket", "cap_note": "10% cashback on Swiggy, Zomato & BigBasket (combined cap ₹500/month)" },
    { "category": "offline_general", "rate_percent": 1.0, "label": "All Other Eligible Spends", "cap_note": "1% unlimited cashback on other eligible retail spends" }
  ],
  "source_url": "https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card",
  "last_verified": "2026-12-30",
  "notes": "Best for: Airtel bills, monthly utilities (via Airtel Thanks), and Swiggy/Zomato/BigBasket. Cashback limits: ₹250/mo on Airtel bills, ₹250/mo on other utilities, ₹500/mo on Swiggy/Zomato/BigBasket (₹1,000/mo max accelerated). Limitations: 25%/10% bill cashback requires paying inside the Airtel Thanks app; 1% base elsewhere; domestic lounge gated on ₹50,000/quarter spend."
};

export const exclusions = [
  { "card_id": "axis_airtel", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions do not earn cashback (1% surcharge waiver on ₹400–₹4,000).", "source_clause": "Airtel Axis T&C", "source_url": "https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card" },
  { "card_id": "axis_airtel", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero cashback and attract a 1% + GST surcharge.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card" },
  { "card_id": "axis_airtel", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Wallet loads earn zero cashback and may attract a 1% + GST fee.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card" },
  { "card_id": "axis_airtel", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends earn zero cashback.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card" },
  { "card_id": "axis_airtel", "category": "insurance", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Insurance payments earn zero cashback.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card" }
];

export const offers = [
  { "card_id": "axis_airtel", "offer_type": "other", "condition_type": "flat", "spend_threshold": null, "frequency": "per_booking", "cap_count": 1, "value_description": "Welcome benefit: ₹500 Amazon e-voucher on first transaction within 30 days of card issuance.", "value_type": "voucher", "estimated_value_inr": 500, "source_url": "https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card" }
];
