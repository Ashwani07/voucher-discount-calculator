// cardCompareEntrySbiBpclOctane.js
// One card, one file. Edit this file to update BPCL SBI Card Octane.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "sbi_bpcl_octane",
  "slug": "sbi-bpcl-octane",
  "name": "SBI BPCL Octane Credit Card",
  "issuer": "SBI Card",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_platinum",
  "eligibility_notes": "Standard SBI Card salaried/self-employed eligibility.",
  "tags": ["fuel", "lounge-access", "dining"],
  "joining_fee": 1499,
  "annual_fee": 1499,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Annual fee ₹1,499 + GST waived on ₹2 Lakh annual spend (6,000 bonus RP welcome benefit on fee payment).",
  "base_reward_multiplier": 1,
  "base_point_value_inr": 0.25,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": {
    "domestic": { "visits": 4, "period": "year", "spend_gate_inr": null, "gate_period": null, "note": "4 complimentary domestic airport lounge visits/year (max 1/quarter)" }
  },
  "category_rates": [
    { "category": "fuel", "rate_percent": 6.25, "label": "Fuel (BPCL Pumps)", "cap_note": "25 RP/₹100 (6.25% value) + 1% surcharge waiver on BPCL fuel up to ₹4,000/txn (2,500 RP/cycle cap)" },
    { "category": "dining_pos", "rate_percent": 2.5, "label": "Dining / Movies / Groceries", "cap_note": "10 RP/₹100 (2.5% value, capped at 7,500 RP/month across these categories)" }
  ],
  "source_url": "https://www.sbicard.com/en/personal/credit-cards/travel/bpcl-sbi-card-octane.page",
  "last_verified": "2026-12-14",
  "notes": "Top co-branded fuel card: 6.25% reward rate (25 RP/₹100 at ₹0.25/RP) + 1% surcharge waiver on BPCL fuel (monthly cap 2,500 RP), plus 2.5% on dining, movies, and groceries."
};

export const exclusions = [
  { "card_id": "sbi_bpcl_octane", "category": "rent", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Rent payments (MCC 6513) earn zero reward points, do not count toward fee waivers, and attract a processing fee.", "source_clause": "SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/travel/bpcl-sbi-card-octane.page" },
  { "card_id": "sbi_bpcl_octane", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Wallet loads (MCC 6540/6541) earn zero reward points.", "source_clause": "SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/travel/bpcl-sbi-card-octane.page" },
  { "card_id": "sbi_bpcl_octane", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends (MCC 9399/9311) earn zero reward points.", "source_clause": "SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/travel/bpcl-sbi-card-octane.page" },
  { "card_id": "sbi_bpcl_octane", "category": "cash_advance", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Cash advances and EMI conversions do not earn reward points.", "source_clause": "SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/travel/bpcl-sbi-card-octane.page" }
];
export const offers = [
  { "card_id": "sbi_bpcl_octane", "offer_type": "other", "condition_type": "flat", "spend_threshold": null, "frequency": "per_booking", "cap_count": 1, "value_description": "Welcome benefit: 6,000 bonus Reward Points (worth ₹1,500) on payment of the ₹1,499 + GST joining fee.", "estimated_value_inr": 1500, "source_url": "https://www.sbicard.com/en/personal/credit-cards/travel/bpcl-sbi-card-octane.page" },
  { "card_id": "sbi_bpcl_octane", "offer_type": "other", "condition_type": "with_spend", "spend_threshold": 300000, "frequency": "yearly", "cap_count": 1, "value_description": "Annual milestone: ₹2,000 e-gift voucher (Aditya Birla Fashion / Yatra / Bata) on ₹3 Lakh annual spend.", "estimated_value_inr": 2000, "source_url": "https://www.sbicard.com/en/personal/credit-cards/travel/bpcl-sbi-card-octane.page" }
];
