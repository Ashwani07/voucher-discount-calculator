// cardCompareEntryAxisHorizon.js
// One card, one file. Edit this file to update Axis Bank Horizon Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js
// Do NOT hand-edit js/cardCompareGeneratedData.js — it's overwritten every run.

export const cardProfile = {
  "id": "axis_horizon",
  "slug": "axis-horizon",
  "name": "Axis Bank Horizon Credit Card",
  "issuer": "Axis Bank",
  "bucket": "mid-tier",
  "eligibility_notes": "Open-market mid-tier travel credit card from Axis Bank (available on Visa & Mastercard variants; replaced/positioned below Axis Atlas after Atlas's fee hike).",
  "tags": [
    "travel",
    "lounge-access",
    "airmiles"
  ],
  "joining_fee": 3000,
  "annual_fee": 3000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": null,
  "waiver_condition": "No spend-based annual fee waiver. Annual fee is ₹3,000 + GST (₹3,540 incl. 18% GST), partially offset by 5,000 Welcome EDGE Miles (Year 1) and 1,500 Renewal EDGE Miles (Year 2+).",
  "base_reward_multiplier": 2,
  "travel_reward_multiplier": 5,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "redemption_value_by_category_inr": {
    "travel_edge_flights_hotels": 1.0,
    "airmiles_standard_1_to_1": 1.0,
    "airmiles_select_partners_2_to_1": 0.5
  },
  "redemption_browse_url": "https://traveledge.axisbank.co.in/",
  "fees_mitc_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card",
  "rewards_mitc_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card",
  "fees_and_charges_page_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card",
  "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card",
  "last_verified": "2026-12-02",
  "notes": "Base earn: 2 EDGE Miles (EM) per ₹100 on eligible retail spends. Travel earn: 5 EM per ₹100 on Axis Travel EDGE portal and direct airline websites/counters (note: unlike Atlas, hotel-direct bookings outside Travel EDGE may earn base 2 EM/₹100 — verify MCC). Miles transfer: 1:1 to most of Axis's 27 partners (2:1 on select exceptions like British Airways, Finnair, Vietnam Airlines); annual caps of 1,00,000 EM (Group A) and 4,00,000 EM (Group B) — higher Group A cap than Atlas's 30,000 EM. No spend-based milestones (unlike Atlas's ₹3L/₹7.5L/₹15L milestones). Forex markup: 3.5% + GST. Lounge access: up to 8 domestic/quarter (Visa) or 6/quarter (Mastercard), gated on ₹50,000 spend in the preceding 3 calendar months; plus 8 international Priority Pass visits/year.",
};

export const exclusions = [
  {
    "card_id": "axis_horizon",
    "category": "fuel",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Excluded from earning EDGE Miles.",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "category": "rent",
    "reward_factor": 0,
    "extra_fee_percent": 1,
    "extra_fee_cap_inr": null,
    "notes": "Rent payments earn zero EDGE Miles and attract a 1% + GST surcharge.",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories & MITC",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "category": "wallet_load",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Wallet loads and gift cards earn zero EDGE Miles.",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "category": "government_payment",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Government institution transactions earn zero EDGE Miles.",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "category": "utilities",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Utility and telecom bill payments earn zero EDGE Miles.",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "category": "insurance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Insurance premiums earn zero EDGE Miles.",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "category": "education",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Education spends earn zero EDGE Miles on Axis Horizon (unlike Axis Atlas).",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "category": "cash_advance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Cash advances and EMI conversions earn zero EDGE Miles.",
    "source_clause": "Axis Bank Horizon Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  }
];

export const offers = [
  {
    "card_id": "axis_horizon",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome benefit: 5,000 EDGE Miles on first transaction of ₹1,000+ within 30 days of card issuance (more than offsets the ₹3,000 + GST joining fee).",
    "value_type": "points",
    "estimated_value_inr": 5000,
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Annual renewal benefit: 1,500 EDGE Miles credited every year upon paying the ₹3,000 + GST renewal fee.",
    "value_type": "points",
    "estimated_value_inr": 1500,
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "offer_type": "travel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": null,
    "value_description": "Accelerated travel earn: 5 EDGE Miles per ₹100 on Travel EDGE portal and direct airline websites/counters.",
    "value_type": "points",
    "estimated_value_inr": null,
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  },
  {
    "card_id": "axis_horizon",
    "offer_type": "lounge",
    "condition_type": "with_spend",
    "spend_threshold": 50000,
    "frequency": "quarterly",
    "cap_count": null,
    "value_description": "Complimentary lounge access: up to 8 domestic/quarter (Visa) or 6 domestic/quarter (Mastercard), gated on ₹50,000 spend in the preceding 3 calendar months; plus 8 international Priority Pass visits/year.",
    "value_type": "lounge",
    "estimated_value_inr": null,
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-horizon-credit-card"
  }
];
