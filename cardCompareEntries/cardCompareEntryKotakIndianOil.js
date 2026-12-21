// cardCompareEntryKotakIndianOil.js
// One card, one file. Edit this file to update Kotak IndianOil Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "kotak_indianoil",
  "slug": "kotak-indianoil",
  "name": "Kotak IndianOil Credit Card",
  "issuer": "Kotak Mahindra Bank",
  "bucket": "entry",
  "card_type": "credit",
  "network": "RuPay",
  "network_tier": "rupay_select",
  "eligibility_notes": "Standard entry-level Kotak eligibility.",
  "tags": ["fuel"],
  "joining_fee": 449,
  "annual_fee": 449,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 50000,
  "waiver_condition": "Annual fee ₹449 + GST waived on ₹50,000 annual spend.",
  "base_reward_multiplier": 1.33,
  "base_point_value_inr": 0.25,
  "base_is_estimate": 1,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    { "category": "fuel", "rate_percent": 4.0, "label": "Fuel (IndianOil Pumps)", "cap_note": "Up to ~4% value back on IndianOil fuel + 1% surcharge waiver (monthly cap)" }
  ],
  "source_url": "https://www.kotak.bank.in/",
  "last_verified": "2026-12-14",
  "notes": "Co-branded RuPay fuel card for IndianOil fuel spends + UPI-linkable."
};

export const exclusions = [
  { "card_id": "kotak_indianoil", "category": "rent", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Rent payments earn zero reward points and attract a 1% + GST transaction fee.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_indianoil", "category": "wallet_load", "reward_factor": 0, "extra_fee_percent": 1, "extra_fee_cap_inr": null, "notes": "Wallet loads earn zero reward points and may attract a 1% + GST fee above threshold limits.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_indianoil", "category": "government_payment", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Government spends are excluded from standard reward point accrual.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_indianoil", "category": "utilities", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Utility bill payments earn zero reward points.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_indianoil", "category": "education", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Education spends earn zero reward points.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" },
  { "card_id": "kotak_indianoil", "category": "insurance", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Insurance payments earn zero reward points.", "source_clause": "Kotak Credit Card T&C", "source_url": "https://www.kotak.bank.in/" }
];
export const offers = [];
