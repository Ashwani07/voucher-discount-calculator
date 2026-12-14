// cardCompareEntryDebitSbiPlatinumVisa.js
// Debit card entry for wallet.html & card comparison.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "debit_sbi_platinum_visa",
  "slug": "debit-sbi-platinum-visa",
  "name": "SBI Platinum International Debit Card (Visa)",
  "issuer": "State Bank of India",
  "bucket": "mid-tier",
  "card_type": "debit",
  "verification_status": "unverified",
  "network": "Visa",
  "network_tier": "visa_platinum",
  "eligibility_notes": "Available to SBI savings account holders (variants by balance tier).",
  "tags": ["lounge-access", "shopping", "dining"],
  "joining_fee": 300,
  "annual_fee": 350,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": null,
  "waiver_condition": "Annual maintenance charge ₹350 + GST (varies by SBI account variant).",
  "base_reward_multiplier": 0.5,
  "base_point_value_inr": 0.25,
  "base_is_estimate": 1,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 2, "period": "quarter", "spend_gate_inr": null, "gate_period": null, "note": "2 domestic airport lounge visits/quarter (backup lounge card)" }
  },
  "category_rates": [
    {
      "category": "online_bank_offers",
      "rate_percent": 10.0,
      "label": "Online Instant Bank Offers",
      "cap_note": "Often eligible for SBI Visa instant discounts (Instamart ₹300+ off, festive sales)"
    }
  ],
  "source_url": "https://sbi.co.in/web/personal-banking/cards/debit-card/sbi-platinum-international-debit-card",
  "last_verified": "2026-12-14",
  "notes": "High-value debit card: BookMyShow BOGO up to ₹500 (1x/month), domestic airport lounge backup, and SBI instant bank promo eligibility."
};

export const exclusions = [];

export const offers = [
  {
    "card_id": "debit_sbi_platinum_visa",
    "offer_type": "movies",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": 1,
    "value_description": "BookMyShow BOGO: Buy 1 Get 1 free up to ₹500, 1x/month",
    "estimated_value_inr": 500,
    "source_url": "https://sbi.co.in/web/personal-banking/cards/debit-card/sbi-platinum-international-debit-card"
  }
];
