// cardCompareEntryIciciTimesBlack.js
// One card, one file. Edit this file to update Times Black ICICI Bank Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node cardCompareBuildData.js
// Do NOT hand-edit js/cardCompareGeneratedData.js — it's overwritten every run.

export const cardProfile = {
  "id": "icici_times_black",
  "slug": "icici-times-black",
  "name": "ICICI Bank Times Black Credit Card",
  "issuer": "ICICI Bank",
  "bucket": "high-tier",
  "eligibility_notes": "Salaried: ₹2,00,000/month income. Self-employed: ₹24,00,000/year ITR.",
  "tags": [
    "travel",
    "lifestyle",
    "lounge-access",
    "shopping",
    "dining"
  ],
  "joining_fee": 20000,
  "annual_fee": 20000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 2500000,
  "waiver_condition": "Annual fee waived from the 2nd year onwards on ₹25,00,000 spend in the previous card year (calculator approximates using your entered annual spend).",
  "base_reward_multiplier": 2,
  "base_point_value_inr": 0.4,
  "base_is_estimate": 0,
  "forex_markup_percent": 1.49,
  "fees_mitc_url": "https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/mitc_cc.pdf",
  "rewards_mitc_url": "https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/times-black-icici-credit-card-terms-conditions.pdf",
  "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card",
  "last_verified": "2026-09-06",
  "notes": "RESOLVED — base rate gap closed. 2% on domestic spend, 2.5% on international, per ICICI's own FAQ. cardData.js is currently single-rate-per-card, so international's 2.5% isn't modeled yet — same simplification already noted for Scapia's app-travel rate. Add a category-level reward_rules table when a second card needs this (now two do). FEE CORRECTION (2026-09-06): joining_fee/annual_fee were previously stored as 23600 — this was the GST-inclusive figure (20000 x 1.18 = 23600 exactly), never labeled as such. Corrected to 20000, the pre-GST figure printed on ICICI's own live page ('₹20,000 + GST'), per site-wide policy to record pre-GST figures as shown on the issuer's page. GST will be layered in separately once the calculator supports it — until then, real cost is understated by the GST amount, same known gap as every other card. FOREX/DCC (2026-09-06): CONFIRMED via direct fetch of the card's own reward-points-tncs.pdf — forex markup and DCC (dynamic currency conversion) markup are the SAME unified rate, 1.49%, not two separate fees. This differs from HDFC Regalia Gold, where forex (2%) and DCC (1.75%) are genuinely two different charges — don't assume that pattern carries over to every card; each issuer's structure needs checking individually. POINT VALUE (2026-09-06): base_point_value_inr of 0.4 is the CASH/statement-credit redemption rate, confirmed via direct fetch of timesblack.com/allrewards ('Cashback at a value of 1 Reward Point = INR 0.40/-'). A higher ceiling of 'up to INR 1/-' exists for non-cash redemption categories (merchandise/vouchers), not modeled here — same conservative-value convention already used for HSBC Premier's redemption range. RENT SURCHARGE (2026-09-06): per the card's own reward-points-tncs.pdf, a 1% fee applies to rent payments via third-party merchants, but only from the 2nd such transaction in a calendar month — the first is fee-free. Recorded on the rent exclusion row below as a flat 1%, which slightly overstates the true cost on a month with only one rent payment — a known, flagged approximation, not a fabricated precision."
};

export const exclusions = [
  {
    "card_id": "icici_times_black",
    "category": "fuel",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Zero reward points on fuel transactions. If mistakenly credited, ICICI explicitly reverses them. Separately, a 1% fuel surcharge WAIVER applies (see offers array) — that's a different mechanism (a fee reduction) from this reward exclusion, don't conflate the two.",
    "source_clause": "ICICI's own FAQ, confirmed",
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "category": "rent",
    "reward_factor": 0,
    "extra_fee_percent": 1,
    "extra_fee_cap_inr": null,
    "notes": "Zero reward points on rent payments (same reversal policy as fuel). Additionally, per the card's own reward-points-tncs.pdf (confirmed via direct fetch, 2026-09-06): a 1% fee applies to rent paid via third-party merchants, starting from the 2ND such transaction each calendar month — the first is fee-free. This extra_fee_percent field has no 'skip first occurrence' concept, so applying 1% flatly will slightly overstate cost for a month with exactly one rent payment. Flagged as a known approximation, not a guess.",
    "source_clause": "Times Black Rewards Points Program T&C (reward-points-tncs.pdf), confirmed directly",
    "source_url": "https://static.timesblack.com/static/reward-points-tncs.pdf"
  },
  {
    "card_id": "icici_times_black",
    "category": "emi_conversion",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Zero reward points on transactions converted to EMI. Same reversal policy as fuel/rent.",
    "source_clause": "ICICI's own FAQ, confirmed",
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "category": "utility_bill_via_app",
    "reward_factor": 1,
    "cap_points_per_statement_cycle": 5000,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "NOT excluded — earns normally, but capped at 5,000 reward points per statement cycle, shared across utility/insurance/education/government payments combined (not 5,000 each). New pattern, distinct from a flat exclusion — schema needs this cap field, which fuel/rent/EMI do not use.",
    "source_clause": "ICICI's own FAQ, confirmed",
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "category": "insurance_premium",
    "reward_factor": 1,
    "cap_points_per_statement_cycle": 5000,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Same shared 5,000-point cap as utility_bill_via_app — see that row for the combined-cap caveat.",
    "source_clause": "ICICI's own FAQ, confirmed",
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "category": "education",
    "reward_factor": 1,
    "cap_points_per_statement_cycle": 5000,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Same shared 5,000-point cap — see utility_bill_via_app row. IMPORTANT CHANNEL CAVEAT, confirmed via direct fetch of reward-points-tncs.pdf (2026-09-06): education payments made through third-party apps (CRED, Cheq, MobiKwik, and similar) earn ZERO points, regardless of the cap — only payments made directly via the college/school's own website or POS machine earn normally (subject to the shared cap). This app's calculator has no payment-channel concept, so it currently assumes the direct-channel case for all education spend, which is optimistic if the reader actually pays via a third-party app. Flagged, not silently modeled.",
    "source_clause": "Times Black Rewards Points Program T&C (reward-points-tncs.pdf), confirmed directly",
    "source_url": "https://static.timesblack.com/static/reward-points-tncs.pdf"
  },
  {
    "card_id": "icici_times_black",
    "category": "government_payment",
    "reward_factor": 1,
    "cap_points_per_statement_cycle": 5000,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Same shared 5,000-point cap — see utility_bill_via_app row.",
    "source_clause": "ICICI's own FAQ, confirmed",
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  }
];

export const offers = [
  {
    "card_id": "icici_times_black",
    "offer_type": "lounge",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Unlimited DOMESTIC lounge access, 1,300+ lounges across 600+ cities, primary + add-on cardholders",
    "estimated_value_inr": null,
    "source_url": "https://www.timesblack.com/"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "lounge",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Unlimited international lounge access via complimentary Priority Pass membership (primary + add-on cardholders) — 1,900+ lounges in 145+ countries.",
    "estimated_value_inr": null,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome/joining benefit (one-time): choice of ₹12,000 Lohono voucher or ₹10,000 EaseMyTrip voucher, delivered by email within 45 business days of paying the joining fee.",
    "value_type": "voucher",
    "estimated_value_inr": 12000,
    "source_url": "https://www.timesblack.com/"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Elite Club: membership offers and access to events at The Quorum Club, plus dining discounts at select restaurants.",
    "estimated_value_inr": null,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": 6,
    "value_description": "Curated Luxury Services: lifestyle management services via CribLife, 6 exclusive offerings per year. MOVED here (2026-09-06) from the welcome-benefit entry — this is a recurring annual entitlement, not a one-time joining perk, per ICICI's own page structure.",
    "estimated_value_inr": null,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "dining",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Gourmet Indulgence: annual Zomato Gold membership for dining privileges. MOVED here (2026-09-06) from the welcome-benefit entry — ICICI's page explicitly labels this an 'annual membership,' so it recurs each card year, not a one-time signup gift.",
    "estimated_value_inr": null,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Recurring annual travel visa benefits with Atlys and OneVasco, worth ₹10,000.",
    "estimated_value_inr": 10000,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Recurring annual lifestyle gift cards: Toni & Guy (₹3,000) and Interflora (₹1,000) — ₹4,000 combined.",
    "estimated_value_inr": 4000,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "shopping",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": null,
    "value_description": "6X reward points on flights/shopping via iShop, 12X reward points on hotel bookings via iShop — layered on top of the 2% base rate, exact rupee value depends on the point-value used for these accelerated categories, not yet separately priced",
    "estimated_value_inr": null,
    "source_url": "https://www.timesblack.com/"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "International spend: 2.5% reward points (vs. 2% domestic base rate), with a unified 1.49% forex / DCC markup fee.",
    "estimated_value_inr": null,
    "source_url": "https://static.timesblack.com/static/reward-points-tncs.pdf"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 2000000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Milestone: one night luxury stay at Ayatana or Lohono, on ₹20,00,000 net spend in a card year.",
    "value_type": "voucher",
    "estimated_value_inr": 20000,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 1000000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Milestone: Tata CLiQ Luxury Gift Card, on ₹10,00,000 net spend in a card year.",
    "value_type": "voucher",
    "estimated_value_inr": 10000,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 500000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Milestone: choice of WeWork day passes (India) or an airport transfer (Thumby Aviation, Avis, or Indian Travel House), on ₹5,00,000 net spend in a card year.",
    "value_type": "voucher",
    "estimated_value_inr": 10000,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 200000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Milestone: Klook international experiences/activities credit, on ₹2,00,000 net spend in a card year.",
    "value_type": "voucher",
    "estimated_value_inr": 10000,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Travel insurance: trip cancellation cover, lost baggage cover, and travel document protection (verify active policy wording in ICICI's T&Cs).",
    "estimated_value_inr": null,
    "source_url": "https://www.timesblack.com/"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Premium Protection: Air Accident Insurance cover (see ICICI's T&C PDF for coverage limits).",
    "estimated_value_inr": null,
    "source_url": "https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/Comprehensive-Insurance-Cover-and-t-and-c.pdf"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "No cancellation charges on domestic flight and hotel bookings, refunded up to ₹12,000/year (contingent on cancellation).",
    "estimated_value_inr": null,
    "source_url": "https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/cancellation-cfar-claim-process.pdf"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "fuel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "1% fuel surcharge waiver at all fuel stations (fuel spends still earn zero reward points).",
    "estimated_value_inr": null,
    "source_url": "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "dining",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Lifestyle perks: Encalm Privé airport lounges, Truefitt & Hill grooming session (₹3,100 value), AAYNA Privé aesthetic clinic session (₹23,000 value), The Quorum Club member events",
    "value_type": "voucher",
    "estimated_value_inr": 26100,
    "source_url": "https://www.timesblack.com/"
  },
  {
    "card_id": "icici_times_black",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "24x7 domestic and international concierge service for bookings and assistance (Toll-free: 1800-267-0731).",
    "estimated_value_inr": null,
    "source_url": "https://www.timesblack.com/"
  }
];