// cardCompareEntryIciciSapphiro.js
// One card, one file. Edit this file to update ICICI Bank Sapphiro Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "icici_sapphiro",
  "slug": "icici-sapphiro",
  "name": "ICICI Bank Sapphiro Credit Card",
  "issuer": "ICICI Bank",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Mastercard",
  "network_tier": "mastercard_world",
  "eligibility_notes": "Salaried/wealth or alumni LTF program.",
  "tags": ["travel", "lounge-access", "dining"],
  "joining_fee": 6500,
  "annual_fee": 3500,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 600000,
  "waiver_condition": "Annual fee ₹3,500 + GST waived on ₹6L/year spend (unless issued LTF under alumni/wealth).",
  "base_reward_multiplier": 2.0,
  "base_point_value_inr": 0.25,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 4, "period": "quarter", "spend_gate_inr": 75000, "gate_period": "quarter", "note": "4 domestic lounge visits/quarter (gated on ₹75,000 spend in preceding quarter)" },
    "international": { "visits": 2, "period": "year", "spend_gate_inr": 0, "gate_period": null, "note": "2 international airport lounge visits/year via Priority Pass" }
  },
  "category_rates": [
    {
      "category": "online_bank_offers",
      "rate_percent": 0.5,
      "label": "Online Instant Bank Offers",
      "cap_note": "Strong ICICI instant bank discounts during Amazon/Flipkart/Instamart sales"
    }
  ],
  "source_url": "https://www.icicibank.com/personal-banking/cards/credit-card/sapphiro-credit-card",
  "last_verified": "2026-12-14",
  "notes": "Low base reward rate (0.5%), primarily valuable for ICICI instant bank offers, BookMyShow BOGO (up to ₹500 twice/month on ₹5k/qtr spend), and Mastercard World golf/hotel perks."
};

export const exclusions = [
  { "card_id": "icici_sapphiro", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions do not earn ICICI reward points.", "source_clause": "ICICI Sapphiro T&C", "source_url": "https://www.icicibank.com/personal-banking/cards/credit-card/sapphiro-credit-card" }
];

export const offers = [
  {
    "card_id": "icici_sapphiro",
    "offer_type": "movies",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": 2,
    "value_description": "BookMyShow BOGO: Buy 1 Get 1 free up to ₹500, twice a month (subject to ₹5,000/quarter spend criteria)",
    "estimated_value_inr": 500,
    "source_url": "https://www.icicibank.com/personal-banking/cards/credit-card/sapphiro-credit-card"
  }
];
