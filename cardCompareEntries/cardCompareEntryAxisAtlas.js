// cardCompareEntryAxisAtlas.js
// One card, one file. Edit this file to update Axis Bank ATLAS Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js
// Do NOT hand-edit js/cardCompareGeneratedData.js — it's overwritten every run.

export const cardProfile = {
  "id": "axis_atlas",
  "slug": "axis-atlas",
  "name": "Axis Bank ATLAS Credit Card",
  "issuer": "Axis Bank",
  "bucket": "high-tier",
  "eligibility_notes": "Historically open to salaried (₹12L+ p.a.) and self-employed (₹15L+ p.a.) applicants; Axis Bank has periodically paused new applications/issuance for Atlas — verify live availability on axis.bank.in.",
  "tags": [
    "travel",
    "lounge-access",
    "airmiles",
    "milestone"
  ],
  "joining_fee": 5000,
  "annual_fee": 10000,
  "current_annual_fee": 5000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": null,
  "waiver_condition": "No spend-based annual fee waiver. Annual fee revised from ₹5,000 + GST to ₹10,000 + GST (₹11,800 incl. 18% GST) effective 01-07-2027 (renewals prior to 01-07-2027 remain ₹5,000 + GST). Tier renewal bonus EDGE Miles partially offset the fee for Gold (2,500 EM) and Platinum (5,000 EM) tiers.",
  "base_reward_multiplier": 2,
  "travel_reward_multiplier": 5,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "redemption_value_by_category_inr": {
    "travel_edge_flights_hotels": 1.0,
    "vouchers": 1.0,
    "airmiles_group_b_1_to_1": 1.0,
    "airmiles_group_a_2_to_1_post_jan2027": 0.5
  },
  "redemption_browse_url": "https://traveledge.axisbank.co.in/",
  "fees_mitc_url": "https://www.axis.bank.in/docs/default-source/default-document-library/terms-and-conditions-for-revision-of-axis-atlas-credit-card.pdf",
  "rewards_mitc_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf",
  "fees_and_charges_page_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-atlas-credit-card",
  "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-atlas-credit-card",
  "last_verified": "2026-12-29",
  "notes": "Post-devaluation profile (2027 revisions). Base earn: 2 EDGE Miles (EM) per ₹100 on eligible retail spends; 5 EM per ₹100 on eligible airline, hotel, and Travel EDGE bookings (capped at ₹2,00,000/month travel spend; base 2 EM/₹100 thereafter). Effective 01-01-2027, Miles Transfer ratios revised down from the previous 1:2 (1 EM = 2 partner miles/points) ratio: Group A = 2 EM : 1 Partner Mile/Point (75% cut from 1:2, capped at 30,000 EM/calendar year), Group B = 1 EM : 1 Partner Mile/Point (50% cut from 1:2, capped at 1,20,000 EM/calendar year). Effective 01-07-2027, annual fee doubles to ₹10,000 + GST (₹11,800). base_point_value_inr is set to ₹1.00 reflecting 1:1 voucher redemption, Travel EDGE portal redemption (1 EM = ₹1), and 1:1 Group B partner transfers (Group A drops to ₹0.50/EM at ₹1/partner mile from 01-01-2027). Forex markup: 3.5% + GST. Lounge access is NOT gated by quarterly spend requirements: Silver 8 domestic / 4 international per year; Gold (₹7.5L annual spend) 12 domestic / 4 international; Platinum (₹15L annual spend) 18 domestic / 4 international.",
};

export const exclusions = [
  {
    "card_id": "axis_atlas",
    "category": "fuel",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Excluded from earning EDGE Miles and excluded from milestone spend qualification.",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "category": "rent",
    "reward_factor": 0,
    "extra_fee_percent": 1,
    "extra_fee_cap_inr": null,
    "notes": "Rent payments earn zero EDGE Miles, do not count toward milestone spends, and attract a 1% + GST surcharge (subject to Axis Bank MITC cap).",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories & MITC",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "category": "wallet_load",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Wallet loads earn zero EDGE Miles and do not count toward milestone spends.",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "category": "government_payment",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Government institution transactions earn zero EDGE Miles and do not count toward milestone spends.",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "category": "insurance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Insurance spends earn zero EDGE Miles and do not count toward milestone spends.",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "category": "utilities",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Utility and telecom payments earn zero EDGE Miles and do not count toward milestone spends.",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "category": "gold_jewellery",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Gold and jewellery purchases earn zero EDGE Miles and do not count toward milestone spends.",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "category": "cash_advance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Cash advances, EMI conversions, and card fees/charges earn zero EDGE Miles.",
    "source_clause": "Axis Bank ATLAS Credit Card T&C — Excluded Categories",
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  }
];

export const offers = [
  {
    "card_id": "axis_atlas",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 1,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome benefit: 2,500 EDGE Miles on completing 1 transaction within 37 days of card issuance (for paid cards issued from 20 April 2024 onwards).",
    "value_type": "points",
    "estimated_value_inr": 2500,
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "offer_type": "travel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": null,
    "value_description": "Accelerated travel earn: 5 EDGE Miles per ₹100 on eligible airline, hotel, and Travel EDGE bookings, capped at ₹2,00,000 cumulative travel spend per month (2 EM/₹100 above cap).",
    "value_type": "points",
    "estimated_value_inr": null,
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-atlas-credit-card"
  },
  {
    "card_id": "axis_atlas",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 300000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Annual milestone tier 1: 2,500 EDGE Miles on ₹3,00,000 eligible annual spend (Silver tier).",
    "value_type": "points",
    "estimated_value_inr": 2500,
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 750000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Annual milestone tier 2: additional 2,500 EDGE Miles (5,000 cumulative) + upgrade to Gold tier on ₹7,50,000 eligible annual spend.",
    "value_type": "points",
    "estimated_value_inr": 2500,
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 1500000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Annual milestone tier 3: additional 5,000 EDGE Miles (10,000 cumulative) + upgrade to Platinum tier on ₹15,00,000 eligible annual spend.",
    "value_type": "points",
    "estimated_value_inr": 5000,
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 750000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Annual tier renewal benefit: 2,500 EDGE Miles for Gold tier (₹7.5L+ prior year spend) or 5,000 EDGE Miles for Platinum tier (₹15L+ prior year spend) upon annual fee renewal; Silver tier receives 0.",
    "value_type": "points",
    "estimated_value_inr": 2500,
    "source_url": "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-atlas-credit-card-terms-and-conditions.pdf"
  },
  {
    "card_id": "axis_atlas",
    "offer_type": "lounge",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Complimentary airport lounge access with NO quarterly spend gating: Silver (8 domestic, 4 international/yr), Gold (12 domestic, 4 international/yr), Platinum (18 domestic, 4 international/yr).",
    "value_type": "lounge",
    "estimated_value_inr": null,
    "source_url": "https://www.axis.bank.in/cards/credit-card/axis-bank-atlas-credit-card"
  }
];
