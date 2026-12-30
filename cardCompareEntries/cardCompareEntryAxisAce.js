// cardCompareEntryAxisAce.js
// One card, one file. Edit this file to update Axis Bank ACE Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "axis_ace",
  "slug": "axis-ace",
  "name": "Axis Bank ACE Credit Card",
  "issuer": "Axis Bank",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "standard",
  "eligibility_notes": "Standard Axis Bank salaried/self-employed eligibility.",
  "tags": ["cashback", "utilities", "dining", "lounge-access"],
  "joining_fee": 499,
  "annual_fee": 499,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Annual fee ₹499 + GST waived on ₹2,00,000 annual spend.",
  "base_reward_multiplier": 1.5,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 4, "period": "year", "spend_gate_inr": 50000, "gate_period": "quarter", "note": "4 domestic airport lounge visits/year, gated on ₹50,000 spend in the preceding 3 calendar months" }
  },
  "category_rates": [
    { "category": "utility_bill_via_app", "rate_percent": 5.0, "label": "Utility Bills & Recharges (Google Pay)", "cap_note": "5% cashback on utility bills/recharges via Google Pay (shares ₹500/month cap with 4% partners)" },
    { "category": "dining_pos", "rate_percent": 4.0, "label": "Swiggy, Zomato & Ola", "cap_note": "4% cashback on Swiggy, Zomato & Ola (shares ₹500/month cap with 5% Google Pay bills)" },
    { "category": "offline_general", "rate_percent": 1.5, "label": "All Other Eligible Spends", "cap_note": "1.5% unlimited cashback on offline & online retail spends" }
  ],
  "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card",
  "last_verified": "2026-12-30",
  "notes": "Best for: Google Pay utility bills (5%) and flat 1.5% unlimited offline/general cashback. Cashback limit: 5% + 4% categories share a ₹500/month cap; 1.5% base cashback is unlimited. Limitations: 5% bill cashback requires Google Pay (Android); domestic lounge gated on ₹50,000/quarter spend; fuel, rent, wallet loads, and govt spends excluded."
};

export const exclusions = [
  { "card_id": "axis_ace", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions earn zero cashback (1% surcharge waiver on ₹400–₹4,000).", "source_clause": "Axis ACE T&C", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card" },
  { "card_id": "axis_ace", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero cashback and attract a 1% + GST surcharge.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card" },
  { "card_id": "axis_ace", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Wallet loads earn zero cashback and may attract a 1% + GST fee.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card" },
  { "card_id": "axis_ace", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends earn zero cashback.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card" },
  { "card_id": "axis_ace", "category": "insurance", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Insurance spends earn zero cashback.", "source_clause": "Axis Bank MITC", "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card" }
];

export const offers = [];
