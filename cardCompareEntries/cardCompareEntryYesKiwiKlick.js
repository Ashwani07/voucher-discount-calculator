// cardCompareEntryYesKiwiKlick.js
// One card, one file. Edit this file to update YES Bank Klick (Kiwi) RuPay Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "yes_kiwi_klick",
  "slug": "yes-kiwi-klick",
  "name": "YES Bank Kiwi (Klick) RuPay Credit Card",
  "issuer": "YES Bank",
  "bucket": "entry",
  "card_type": "credit",
  "network": "RuPay",
  "network_tier": "rupay_select",
  "eligibility_notes": "Salaried/self-employed Indian residents; applied via Kiwi app.",
  "tags": ["cashback", "upi", "lounge-access"],
  "joining_fee": 0,
  "annual_fee": 0,
  "fees_gst_inclusive": true,
  "waiver_spend_threshold": null,
  "waiver_condition": "Lifetime Free base card (₹0). Optional Kiwi Neon membership costs ₹999 + GST/year for 2%–5% milestone tiers & lounge access.",
  "base_reward_multiplier": 1.5,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 3, "period": "year", "spend_gate_inr": 50000, "gate_period": "year", "note": "Requires Kiwi Neon (₹999 + GST/yr): unlocks airport lounge visits at ₹50k / ₹1L / ₹1.5L yearly spend tiers" }
  },
  "category_rates": [
    { "category": "offline_general", "rate_percent": 1.5, "label": "UPI Scan & Pay (Offline QR)", "cap_note": "1.5% base cashback (up to 5% with paid Kiwi Neon at ₹1.5L/yr); monthly base UPI cashback capped at 1% of credit limit" },
    { "category": "online_shopping", "rate_percent": 0.5, "label": "Online UPI Spends", "cap_note": "0.5% cashback on online UPI payments (min 500 Kiwis = ₹125 to redeem)" }
  ],
  "source_url": "https://gokiwi.in/",
  "last_verified": "2026-12-30",
  "notes": "Best for: Lifetime-free UPI Scan & Pay (1.5% base, up to 5% with ₹999 + GST Kiwi Neon). Cashback limit: monthly base UPI cashback capped at 1% of your credit limit; min ₹125 (500 Kiwis) to redeem. Limitations: 0.5% on online UPI; fuel, utilities, insurance, rent, wallet loads, and govt spends excluded."
};

export const exclusions = [
  { "card_id": "yes_kiwi_klick", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn Kiwis/cashback.", "source_clause": "Kiwi / YES Bank T&C", "source_url": "https://gokiwi.in/" },
  { "card_id": "yes_kiwi_klick", "category": "utilities", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Utility transactions do not earn Kiwis/cashback.", "source_clause": "Kiwi / YES Bank T&C", "source_url": "https://gokiwi.in/" },
  { "card_id": "yes_kiwi_klick", "category": "insurance", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Insurance payments do not earn Kiwis/cashback.", "source_clause": "Kiwi / YES Bank T&C", "source_url": "https://gokiwi.in/" },
  { "card_id": "yes_kiwi_klick", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments do not earn cashback and may attract a surcharge.", "source_clause": "Kiwi / YES Bank T&C", "source_url": "https://gokiwi.in/" },
  { "card_id": "yes_kiwi_klick", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Wallet loads do not earn Kiwis/cashback.", "source_clause": "Kiwi / YES Bank T&C", "source_url": "https://gokiwi.in/" },
  { "card_id": "yes_kiwi_klick", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends do not earn Kiwis/cashback.", "source_clause": "Kiwi / YES Bank T&C", "source_url": "https://gokiwi.in/" }
];

export const offers = [
  { "card_id": "yes_kiwi_klick", "offer_type": "other", "condition_type": "with_spend", "spend_threshold": 150000, "frequency": "yearly", "cap_count": 1, "value_description": "Kiwi Neon tier (₹999 + GST/yr): boosts Scan & Pay to 2% base, 3% at ₹50k/yr, 4% at ₹1L/yr, and 5% at ₹1.5L/yr.", "value_type": "points", "estimated_value_inr": null, "source_url": "https://gokiwi.in/" }
];
