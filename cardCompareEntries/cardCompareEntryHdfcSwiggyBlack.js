// cardCompareEntryHdfcSwiggyBlack.js
// One card, one file. Edit this file to update HDFC Swiggy Black Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "hdfc_swiggy_black",
  "slug": "hdfc-swiggy-black",
  "name": "HDFC Swiggy Black Credit Card",
  "issuer": "HDFC Bank (co-brand: Swiggy)",
  "bucket": "entry",
  "card_type": "credit",
  "network": "Mastercard",
  "network_tier": "mastercard_world",
  "eligibility_notes": "No published income threshold on the official product page; standard HDFC Bank credit underwriting applies.",
  "tags": ["cashback", "dining", "shopping"],
  "joining_fee": 1000,
  "annual_fee": 1000,
  "fees_gst_inclusive": false,
  "waiver_spend_threshold": 200000,
  "waiver_condition": "Renewal fee ₹1,000 + GST waived on ₹2 Lakh annual spend (joining fee waived on ₹75k spend in 90 days).",
  "base_reward_multiplier": 1,
  "base_point_value_inr": 1,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    { "category": "swiggy", "rate_percent": 10.0, "label": "Swiggy / Instamart / Dineout", "cap_note": "10% statement cashback up to ₹1,500/month" },
    { "category": "online_shopping", "rate_percent": 5.0, "label": "Online Shopping (Select MCCs)", "cap_note": "5% cashback on select online merchants up to ₹1,500/month" },
    { "category": "offline_general", "rate_percent": 1.0, "label": "Offline Shopping / General", "cap_note": "1% statement cashback capped at ₹1,000/month" }
  ],
  "fees_mitc_url": "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf",
  "rewards_mitc_url": null,
  "source_url": "https://www.hdfc.bank.in/credit-cards/swiggy-hdfc-bank-credit-card",
  "last_verified": "2026-12-14",
  "notes": "Higher-tier Swiggy HDFC variant (BLCK): 10% cashback on Swiggy (cap ₹1,500/mo), 5% on select online merchants (cap ₹1,500/mo), 1% on other eligible spends (cap ₹1,000/mo), credited directly to statement balance. 3.5% + GST forex markup."
};

export const exclusions = [
  { "card_id": "hdfc_swiggy_black", "category": "education", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Education transactions earn zero cashback.", "source_clause": "HDFC master MITC, Reward Points section, item (l)", "source_url": "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf" },
  { "card_id": "hdfc_swiggy_black", "category": "fuel", "reward_factor": 0, "extra_fee_percent": null, "extra_fee_cap_inr": null, "notes": "Fuel transactions earn zero cashback.", "source_clause": "HDFC master MITC, fuel surcharge footnote", "source_url": "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf" }
];

export const offers = [];
