// cardCompareEntryKotakAirPlus.js
// One card, one file. Edit this file to update Kotak Air+ Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js
// Do NOT hand-edit js/cardCompareGeneratedData.js — it's overwritten every run.

export const cardProfile = {
  "id": "kotak_air_plus",
  "slug": "kotak-air-plus",
  "name": "Kotak Air+ Credit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "mid-tier",
  "eligibility_notes": "Open-market mid-tier travel credit card from Kotak Mahindra Bank (sits between Kotak Air and Kotak Air+ Prime).",
  "tags": [
    "travel",
    "lounge-access",
    "airmiles"
  ],
  "joining_fee": 3000,
  "annual_fee": 3000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 400000,
  "waiver_condition": "Annual renewal fee of ₹3,000 + GST waived on ₹4,00,000+ annual retail spend. If renewal fee is paid, 2,500 Air Miles are credited as a renewal benefit.",
  "base_reward_multiplier": 2,
  "travel_reward_multiplier": 5,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 2.0,
  "redemption_value_by_category_inr": {
    "kotak_unbox_flights_hotels": 1.0,
    "accor_all_2_to_1_est": 0.9
  },
  "redemption_browse_url": "https://www.kotak.bank.in/",
  "card_type": "credit",
  "lounge": {
    "domestic": { "visits": 4, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "4 domestic airport lounge visits/year (up to 2/quarter)" },
    "international": { "visits": 2, "period": "year", "note": "2 complimentary Priority Pass international lounge visits/year" }
  },
  "category_rates": [
    { "category": "flights_hotels", "rate_percent": 5.0, "label": "Flights / Hotels (Kotak Unbox)", "cap_note": "5 Air Miles / ₹100 on Kotak Unbox flights & hotels (1 Air Mile = ₹1)" }
  ],
  "fees_mitc_url": "https://www.kotak.bank.in/",
  "rewards_mitc_url": "https://www.kotak.bank.in/",
  "fees_and_charges_page_url": "https://www.kotak.bank.in/",
  "source_url": "https://www.kotak.bank.in/",
  "last_verified": "2026-12-29",
  "notes": "Base earn: 2 Air Miles per ₹100 on eligible domestic retail spends. Accelerated travel earn: 5 Air Miles per ₹100 on flight and hotel bookings via the Kotak Unbox portal (1 Air Mile = ₹1 on Kotak Unbox flights/hotels; also transferable to Accor Live Limitless at 2:1, confirmed via kotak.bank.in 2026-12-29, yielding ~₹0.88–₹1.00/Air Mile at ₹1.75–₹2.00/ALL pt; min 1,000 Air Miles, 3–5 working days). Note: international transactions do NOT earn Air Miles on standard Kotak Air+ (confirmed via kotak.bank.in, 2026-12-29). Joining & annual fee: ₹3,000 + GST (waived at ₹4,00,000 annual spend). Welcome benefit: 2,500 Air Miles within 120 days of issuance on payment of joining fee. Lounge access: 4 domestic visits/year (up to 2/quarter) + 2 international Priority Pass visits/year. Fuel surcharge waiver on ₹400–₹7,500 transactions.",
};

export const exclusions = [
  {
    "card_id": "kotak_air_plus",
    "category": "fuel",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Excluded from earning Air Miles (separate fuel surcharge waiver applies on ₹400–₹7,500).",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "rent",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Rental payments earn zero Air Miles.",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "wallet_load",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Wallet loads earn zero Air Miles.",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "government_payment",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Government spends earn zero Air Miles.",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "utilities",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Utility and telecom bills earn zero Air Miles.",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "insurance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Insurance premiums earn zero Air Miles.",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "education",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Education spends earn zero Air Miles.",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "international_spend",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "International transactions do not earn Air Miles on the standard Kotak Air+ card (forex markup is 2% + GST).",
    "source_clause": "Kotak Air+ Credit Card Features & T&C",
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "category": "cash_advance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Cash advances, EMI transactions, and online gaming earn zero Air Miles.",
    "source_clause": "Kotak Air+ Credit Card T&C — Excluded Categories",
    "source_url": "https://www.kotak.bank.in/"
  }
];

export const offers = [
  {
    "card_id": "kotak_air_plus",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome benefit: 2,500 Air Miles credited within 120 days of issuance upon payment of the ₹3,000 + GST joining fee.",
    "value_type": "points",
    "estimated_value_inr": 2500,
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "offer_type": "travel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": null,
    "value_description": "Accelerated travel earn: 5 Air Miles per ₹100 on flights and hotels booked via the Kotak Unbox portal.",
    "value_type": "points",
    "estimated_value_inr": null,
    "source_url": "https://www.kotak.bank.in/"
  },
  {
    "card_id": "kotak_air_plus",
    "offer_type": "lounge",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Complimentary airport lounge access: 4 domestic visits per calendar year (up to 2/quarter) + 2 international Priority Pass visits per calendar year.",
    "value_type": "lounge",
    "estimated_value_inr": null,
    "source_url": "https://www.kotak.bank.in/"
  }
];
