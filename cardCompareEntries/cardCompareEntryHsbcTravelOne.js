// cardCompareEntryHsbcTravelOne.js
// One card, one file. Edit this file to update HSBC TravelOne Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js
// Do NOT hand-edit js/cardCompareGeneratedData.js — it's overwritten every run.

export const cardProfile = {
  "id": "hsbc_travel_one",
  "slug": "hsbc-travel-one",
  "name": "HSBC TravelOne Credit Card",
  "issuer": "HSBC",
  "bucket": "mid-tier",
  "eligibility_notes": "Open-market Mastercard World travel credit card (unlike HSBC Premier, does not require a Premier banking relationship).",
  "tags": [
    "travel",
    "lounge-access",
    "airmiles",
    "dining",
    "lifestyle"
  ],
  "joining_fee": 4999,
  "annual_fee": 4999,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 800000,
  "waiver_condition": "Annual renewal fee of ₹4,999 + GST waived on ₹8,00,000+ spend in the previous anniversary year.",
  "base_reward_multiplier": 2,
  "travel_reward_multiplier": 4,
  "international_reward_multiplier": 4,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "redemption_value_by_category_inr": {
    "airmiles_1_to_1": 1.0,
    "accor_all_1_to_1_est": 1.8
  },
  "redemption_browse_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/rewards/",
  "card_type": "credit",
  "network": "Mastercard",
  "network_tier": "mastercard_world",
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 6, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "6 complimentary domestic airport lounge visits/year" },
    "international": { "visits": 4, "period": "year", "note": "4 complimentary international airport lounge visits/year" }
  },
  "category_rates": [
    { "category": "flights_hotels", "rate_percent": 4.0, "label": "Flights / Travel Aggregators", "cap_note": "4 RP / ₹100 (4% at 1:1 airmiles; higher via 1:1 Accor ALL)" },
    { "category": "international_forex", "rate_percent": 4.0, "label": "International / Forex", "cap_note": "4 RP / ₹100 (4% earn vs 3.5% + GST forex markup)" }
  ],
  "fees_mitc_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/",
  "rewards_mitc_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/rewards/",
  "fees_and_charges_page_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/",
  "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/",
  "last_verified": "2026-12-29",
  "notes": "Base earn: 2 Reward Points (RP) per ₹100 on all eligible spends with no cap. Accelerated earn: 4 RP per ₹100 on flights, travel aggregators, and foreign currency transactions. Instant 1:1 conversion of Reward Points to Air Miles & hotel partner points in the HSBC India mobile app, including Accor Live Limitless (ALL) at 1:1 (verified via accor.com, 2026-12-29). ALL points carry a fixed euro-pegged redemption value (2,000 ALL = EUR 40, roughly ₹1.75–₹2.00/pt per miles.html). base_point_value_inr stays conservatively at ₹1.00 for general 1:1 partner transfers. Annual milestone: 10,000 bonus RP on net eligible spend >₹12,00,000 per anniversary year (confirmed via milestone-benefits-2-tnc.pdf; separate from the ₹8,00,000 annual fee waiver). Joining & annual fee: ₹4,999 + GST, waived on ₹8,00,000 annual spend. Forex markup: 3.5% + GST. Lounge access: 6 domestic and 4 international airport lounge visits per year. Purchase protection: up to USD 20,000 per year. Includes Mastercard World Platform golf benefits (4 complimentary rounds + 12 lessons/year, max 1/month; 50% off green fees thereafter) and The Bicester Collection Villages eVIP privileges.",
};

export const exclusions = [
  {
    "card_id": "hsbc_travel_one",
    "category": "fuel",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Excluded from earning HSBC reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "rent",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Rent payments are excluded from earning reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "wallet_load",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Wallet loads and money/P2P transfers are excluded from earning reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "government_payment",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Government payments are excluded from earning reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "education",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Education fees / school and college transactions are excluded from earning reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "insurance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Insurance premiums are excluded from earning reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "utilities",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Utility and telecom bill payments are excluded from earning reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "gold_jewellery",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Jewellery purchases are excluded from earning reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  },
  {
    "card_id": "hsbc_travel_one",
    "category": "cash_advance",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Cash withdrawals and related fees earn zero reward points.",
    "source_clause": "HSBC TravelOne Reward Points Exclusions",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-reward-points-exclusions"
  }
];

export const offers = [
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "travel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": null,
    "value_description": "Accelerated earn: 4 Reward Points per ₹100 spent on flights, travel aggregators, and in foreign currency.",
    "value_type": "points",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-travelone-accelerated-points"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 1200000,
    "frequency": "yearly",
    "cap_count": 1,
    "value_description": "Annual milestone: 10,000 bonus Reward Points when annual spend exceeds ₹12,00,000.",
    "value_type": "points",
    "estimated_value_inr": 10000,
    "source_url": "https://www.hsbc.bank.in/content/dam/hsbc/in/documents/milestone-benefits-2-tnc.pdf"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "lounge",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Complimentary airport lounge access: 6 domestic and 4 international lounge visits every year.",
    "value_type": "lounge",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/#fn-lounge-list-travelone"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "travel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": null,
    "offer_source": "vendor_offer",
    "value_description": "15% off domestic & international flights and hotels on Yatra (code: HSBCTRAVEL1), EaseMyTrip flights & hotels (code: EMTHSBCT1), Paytm flights (code: HSBCTRAVEL), Cleartrip flights (code: CTHSBCTRAVELONE), and up to 15% off on Goibibo flights, hotels & homestays (code: GOHSBCTRAVEL1).",
    "value_type": "discount",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "travel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": null,
    "offer_source": "vendor_offer",
    "value_description": "10% off international and domestic flights and hotels on ixigo (codes: IXHSBCD for domestic, IXHSBCN for international).",
    "value_type": "discount",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/content/dam/hsbc/in/documents/credit-cards/offers/ixigo-t1-tnc.pdf"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "travel",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": 2,
    "offer_source": "vendor_offer",
    "value_description": "11% off hotel bookings with StayVista (code: HSBCTRAVEL), max 2 bookings per card per year, up to ₹3,000 saving per booking.",
    "value_type": "discount",
    "estimated_value_inr": 6000,
    "source_url": "https://www.hsbc.bank.in/content/dam/hsbc/in/documents/credit-cards/travelone/stayvista-tnc.pdf"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "shopping",
    "condition_type": "with_spend",
    "spend_threshold": 8000,
    "frequency": "yearly",
    "cap_count": 1,
    "offer_source": "vendor_offer",
    "value_description": "Up to 20% off (max ₹3,000) on AdaniOne duty-free when spending ₹8,000+, once per card per year (code: HSBCTRAVELONE).",
    "value_type": "discount",
    "estimated_value_inr": 3000,
    "source_url": "https://www.hsbc.bank.in/content/dam/hsbc/in/documents/credit-cards/travelone/adani-one-tnc.pdf"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "dining",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": null,
    "offer_source": "vendor_offer",
    "value_description": "10% off dining bills up to ₹1,000 with EazyDiner; plus District by Zomato offers (10% off events via HSBCTOEVENTS, dining via HSBCTODINING, and BOGO movie tickets twice/month via HSBCTOMOV).",
    "value_type": "discount",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/content/dam/hsbc/in/documents/credit-cards/offers/eazydiner-tnc.pdf"
  },
  {
    "card_id": "hsbc_travel_one",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": 4,
    "value_description": "Mastercard World Golf Program: 4 complimentary rounds of golf + 12 complimentary lessons per calendar year (max 1/month) and 50% off green fees on additional rounds; plus USD 20,000/year purchase protection and The Bicester Collection Villages eVIP pass.",
    "value_type": "lifestyle",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/travelone/"
  }
];
