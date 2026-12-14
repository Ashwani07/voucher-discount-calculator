// cardCompareEntryHdfcTataNeuInfinity.js
// One card, one file. Edit this file to update Tata Neu Infinity HDFC Bank Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "hdfc_tata_neu_infinity",
  "slug": "hdfc-tata-neu-infinity",
  "name": "Tata Neu Infinity HDFC Bank Credit Card",
  "issuer": "HDFC Bank (co-brand: Tata Neu)",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "RuPay",
  "network_tier": "rupay_select",
  "eligibility_notes": "Salaried ≥₹1L/month or self-employed ≥₹12L ITR.",
  "tags": ["cashback", "shopping", "lounge-access"],
  "joining_fee": 1499,
  "annual_fee": 1499,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 300000,
  "waiver_condition": "Annual fee ₹1,499 + GST waived on ₹3 Lakh annual spend.",
  "base_reward_multiplier": 1.5,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 2.0,
  "lounge": {
    "domestic": { "visits": 8, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "8 domestic airport lounge visits/year (2/quarter; check latest HDFC spend gate)" },
    "international": { "visits": 4, "period": "year", "note": "4 international Priority Pass visits/year (Visa variant)" }
  },
  "category_rates": [
    { "category": "online_shopping", "rate_percent": 5.0, "label": "Tata Neu Partner Brands", "cap_note": "5% NeuCoins on Tata Neu app/brands (up to 10% with NeuPass)" },
    { "category": "utilities_nps", "rate_percent": 5.0, "label": "Utilities / Insurance (via Tata Neu)", "cap_note": "5% NeuCoins on Tata Pay utility/bill payments (monthly caps apply)" },
    { "category": "offline_general", "rate_percent": 1.5, "label": "Offline & UPI (Tata Neu App)", "cap_note": "1.5% NeuCoins (500 NeuCoins/mo cap on UPI)" }
  ],
  "source_url": "https://www.hdfc.bank.in/credit-cards/tata-neu-infinity-hdfc-bank-credit-card",
  "last_verified": "2026-12-14",
  "notes": "1 NeuCoin = ₹1 on Tata Neu ecosystem (BigBasket, 1mg, Croma, Air India, Taj). Strong RuPay UPI & utility card."
};

export const exclusions = [
  { "card_id": "hdfc_tata_neu_infinity", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends earn zero NeuCoins.", "source_clause": "HDFC MITC", "source_url": "https://www.hdfc.bank.in/credit-cards/tata-neu-infinity-hdfc-bank-credit-card" },
  { "card_id": "hdfc_tata_neu_infinity", "category": "rent", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero NeuCoins.", "source_clause": "HDFC MITC", "source_url": "https://www.hdfc.bank.in/credit-cards/tata-neu-infinity-hdfc-bank-credit-card" }
];

export const offers = [];
