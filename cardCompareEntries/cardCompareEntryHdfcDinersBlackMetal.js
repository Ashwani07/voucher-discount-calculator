// cardCompareEntryHdfcDinersBlackMetal.js
// One card, one file. Edit this file to update HDFC Diners Club Black Metal Edition.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "hdfc_dbm",
  "slug": "hdfc-diners-black-metal",
  "name": "HDFC Diners Club Black Metal Edition",
  "issuer": "HDFC Bank",
  "bucket": "high-tier",
  "card_type": "credit",
  "network": "Diners",
  "network_tier": null,
  "eligibility_notes": "Salaried ≥₹2.5L/month or self-employed ≥₹30L ITR.",
  "tags": ["travel", "airmiles", "lounge-access", "dining", "lifestyle"],
  "joining_fee": 10000,
  "annual_fee": 10000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 800000,
  "waiver_condition": "Annual fee ₹10,000 + GST waived on ₹8 Lakh annual spend.",
  "base_reward_multiplier": 3.33,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 2.0,
  "lounge": {
    "domestic": { "visits": 99, "period": "year", "spend_gate_inr": 0, "gate_period": null, "note": "Unlimited domestic airport lounge access (primary + add-on)" },
    "international": { "visits": 99, "period": "year", "spend_gate_inr": 0, "gate_period": null, "note": "Unlimited international airport lounge access" }
  },
  "category_rates": [
    { "category": "flights_hotels", "rate_percent": 16.65, "label": "Flights / Hotels / SmartBuy", "cap_note": "5X flights (16.65%) to 10X hotels (33.3%) via SmartBuy (bonus caps: 10,000 RP/mo, 10,000 RP/day, 3,000 RP/mo voucher sub-cap; max ₹75K/mo on 5X flights)" },
    { "category": "offline_general", "rate_percent": 3.33, "label": "Offline Shopping / General", "cap_note": "5 RP / ₹150 (3.33% at ₹1/RP on SmartBuy travel/airmiles)" },
    { "category": "international_forex", "rate_percent": 3.33, "label": "International / Forex", "cap_note": "2% forex markup vs 3.33% base earn" }
  ],
  "source_url": "https://www.hdfc.bank.in/credit-cards/diners-club-black-metal-edition",
  "last_verified": "2026-12-29",
  "notes": "Flagship Diners Club card: 3.33% base rate (5 RP/₹150), unlimited domestic/international lounges, 2% forex markup, and 10,000 bonus RP on ₹4L quarterly spend. SMARTBUY ACCELERATED BONUS CAPS (verified 2026-12-29 via hdfc.bank.in): 10,000 RP/calendar month overall, 10,000 RP/day daily cap, 3,000 RP/month brand-voucher sub-cap (GyFTR/Woohoo). For 5X flights (4X bonus = 20 RP/₹150), max bonus-eligible flight spend is ₹75,000/month (or day)."
};

export const exclusions = [
  { "card_id": "hdfc_dbm", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn reward points.", "source_clause": "HDFC MITC", "source_url": "https://www.hdfc.bank.in/credit-cards/diners-club-black-metal-edition" },
  { "card_id": "hdfc_dbm", "category": "rent", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero reward points.", "source_clause": "HDFC MITC", "source_url": "https://www.hdfc.bank.in/credit-cards/diners-club-black-metal-edition" }
];

export const offers = [];
