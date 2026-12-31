// cardCompareEntrySbiCashback.js
// One card, one file. Edit this file to update SBI Cashback Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "sbi_cashback",
  "slug": "sbi-cashback",
  "name": "SBI Cashback Credit Card",
  "issuer": "SBI Card",
  "bucket": "mid-tier",
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_signature",
  "eligibility_notes": "Standard SBI Card salaried/self-employed eligibility.",
  "tags": ["cashback", "shopping"],
  "joining_fee": 999,
  "annual_fee": 999,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Renewal fee ₹999 + GST waived on ₹2 Lakh annual spend.",
  "base_reward_multiplier": 1,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    {
      "category": "online_shopping",
      "rate_percent": 5.0,
      "label": "Online Shopping",
      "cap_note": "5% cashback on online spends without merchant restriction, capped at ₹2,000/month (₹40,000 spend)"
    },
    {
      "category": "offline_general",
      "rate_percent": 1.0,
      "label": "Offline Shopping / General",
      "cap_note": "1% cashback on offline spends, capped at ₹2,000/month (₹4,000/mo combined max)"
    }
  ],
  "source_url": "https://www.sbicard.com/en/personal/credit-cards/rewards/cashback-sbi-card.page",
  "last_verified": "2026-12-31",
  "notes": "5% cashback on online spends (excluding utilities, rent, fuel, insurance, jewellery, gift cards, wallets, education, railways) capped at ₹2,000 per billing cycle (max ₹40K spend); 1% on offline eligible spends capped at ₹2,000 per billing cycle (₹4,000/mo combined, effective 1 Apr 2026). Excluded from SBI instant bank discount promos."
};

export const exclusions = [
  { "card_id": "sbi_cashback", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "No cashback on fuel spends; 1% fuel surcharge waiver applies on ₹500–₹3,000.", "source_clause": "Cashback SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/rewards/cashback-sbi-card.page" },
  { "card_id": "sbi_cashback", "category": "utility_bill_via_app", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Utilities excluded from 5% and 1% cashback.", "source_clause": "Cashback SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/rewards/cashback-sbi-card.page" },
  { "card_id": "sbi_cashback", "category": "insurance_premium", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Insurance payments excluded from cashback.", "source_clause": "Cashback SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/rewards/cashback-sbi-card.page" },
  { "card_id": "sbi_cashback", "category": "rent", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Rent payments excluded from cashback.", "source_clause": "Cashback SBI Card T&C", "source_url": "https://www.sbicard.com/en/personal/credit-cards/rewards/cashback-sbi-card.page" }
];

export const offers = [];
