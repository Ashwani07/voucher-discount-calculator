// cardCompareEntryKotakAir.js
// One card, one file. Edit this file to update Kotak Air Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "kotak_air",
  "slug": "kotak-air",
  "name": "Kotak Air Credit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "entry",
  "card_type": "credit",
  "eligibility_notes": "Open-market entry travel credit card from Kotak Mahindra Bank.",
  "tags": ["travel", "lounge-access", "airmiles"],
  "joining_fee": 0,
  "annual_fee": 999,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": null,
  "waiver_condition": "₹999 + GST annual fee (1,000 bonus Air Miles welcome/renewal benefit; verify exact spend-waiver threshold on kotak.bank.in).",
  "base_reward_multiplier": 1,
  "travel_reward_multiplier": 3,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "redemption_value_by_category_inr": {
    "kotak_unbox_flights_hotels": 1.0
  },
  "lounge": {
    "domestic": { "visits": 4, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "4 domestic airport lounge visits/year (up to 2/quarter)" }
  },
  "category_rates": [
    { "category": "flights_hotels", "rate_percent": 3.0, "label": "Flights / Hotels (Kotak Unbox)", "cap_note": "3 Air Miles / ₹100 on Kotak Unbox flights & hotels (capped at 5,000 Air Miles/cycle)" }
  ],
  "source_url": "https://www.kotak.bank.in/",
  "last_verified": "2026-12-14",
  "notes": "Base earn: 1 Air Mile per ₹100 on eligible retail spends. Accelerated travel earn: 3 Air Miles per ₹100 on Kotak Unbox flights & hotels (1 Air Mile = ₹1 on Kotak Unbox). 4 domestic lounge visits/year (up to 2/quarter)."
};

export const exclusions = [
  { "card_id": "kotak_air", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel spends do not earn Air Miles (1% fuel surcharge waiver applies).", "source_clause": "Kotak Air T&C", "source_url": "https://www.kotak.bank.in/" }
];

export const offers = [];
