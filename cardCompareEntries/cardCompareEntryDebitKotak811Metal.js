// cardCompareEntryDebitKotak811Metal.js
// Debit card entry for wallet.html & card comparison.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "debit_kotak_811_metal",
  "slug": "debit-kotak-811-metal",
  "name": "Kotak 811 Metal Debit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "mid-tier",
  "card_type": "debit",
  "verification_status": "unverified",
  "network": "Visa",
  "network_tier": "visa_signature",
  "eligibility_notes": "Kotak 811 Super / Metal account holders.",
  "tags": ["cashback", "fuel", "dining", "lounge-access"],
  "joining_fee": 999,
  "annual_fee": 999,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": null,
  "waiver_condition": "Annual fee applies (check Kotak 811 Metal account terms).",
  "base_reward_multiplier": 5.0,
  "base_point_value_inr": 1.0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 1, "period": "quarter", "spend_gate_inr": 0, "gate_period": null, "note": "1 domestic airport lounge visit/quarter with zero spend requirement" }
  },
  "category_rates": [
    {
      "category": "fuel",
      "rate_percent": 5.0,
      "label": "Fuel",
      "cap_note": "Flat 5% cashback on fuel spends (subject to monthly cap)"
    },
    {
      "category": "dining_zomato",
      "rate_percent": 20.0,
      "label": "Dining Out (Zomato)",
      "cap_note": "20% off on Zomato Dining (min spend ₹2,000)"
    }
  ],
  "source_url": "https://www.kotak811.com/",
  "last_verified": "2026-12-14",
  "notes": "Standout debit card: flat 5% cashback on fuel, 20% off Zomato dining (min ₹2k), BookMyShow BOGO up to ₹300 (1x/mo, min ₹400), and 1 zero-spend domestic lounge visit/quarter."
};

export const exclusions = [];

export const offers = [
  {
    "card_id": "debit_kotak_811_metal",
    "offer_type": "movies",
    "condition_type": "with_spend",
    "spend_threshold": 400,
    "frequency": "monthly",
    "cap_count": 1,
    "value_description": "BookMyShow BOGO: Buy 1 Get 1 free up to ₹300, 1x/month (min ₹400 booking)",
    "estimated_value_inr": 300,
    "source_url": "https://www.kotak811.com/"
  },
  {
    "card_id": "debit_kotak_811_metal",
    "offer_type": "dining",
    "condition_type": "with_spend",
    "spend_threshold": 2000,
    "frequency": "monthly",
    "cap_count": 1,
    "value_description": "Zomato Dining: 20% off on dining bills ≥₹2,000",
    "estimated_value_inr": 500,
    "source_url": "https://www.kotak811.com/"
  }
];
