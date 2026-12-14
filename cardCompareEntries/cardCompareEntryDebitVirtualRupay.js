// cardCompareEntryDebitVirtualRupay.js
// Debit card entry for wallet.html & card comparison.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node js/cardCompareBuildData.js

export const cardProfile = {
  "id": "debit_virtual_rupay",
  "slug": "debit-virtual-rupay",
  "name": "Free Virtual RuPay Debit Card (SBI / Bank)",
  "issuer": "RuPay / Bank Savings",
  "bucket": "entry",
  "card_type": "debit",
  "verification_status": "unverified",
  "network": "RuPay",
  "network_tier": "rupay_select",
  "eligibility_notes": "Free virtual RuPay debit card issued via netbanking/mobile app.",
  "tags": ["shopping"],
  "joining_fee": 0,
  "annual_fee": 0,
  "fees_gst_inclusive": true,
  "waiver_spend_threshold": null,
  "waiver_condition": "Lifetime free virtual debit card.",
  "base_reward_multiplier": 0,
  "base_point_value_inr": 0,
  "base_is_estimate": 0,
  "forex_markup_percent": 3.5,
  "lounge": null,
  "category_rates": [
    {
      "category": "cc_bill_payments",
      "rate_percent": 0,
      "label": "Credit Card Bill Payments (CRED / Paytm)",
      "cap_note": "Zero-fee RuPay debit rail for credit card bill payments without holding a paid RuPay credit card"
    }
  ],
  "source_url": "https://www.rupay.co.in/",
  "last_verified": "2026-12-14",
  "notes": "Zero-fee virtual RuPay debit card used for credit card bill payments on CRED/Paytm and RuPay-only promos."
};

export const exclusions = [];

export const offers = [];
