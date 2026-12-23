// cardCompareEntryHsbcVisaPlatinum.js
// One card, one file. Edit this file to update HSBC Visa Platinum Credit Card.
// After editing, regenerate js/cardCompareGeneratedData.js by running:
//   node cardCompareBuildData.js
// Do NOT hand-edit js/cardCompareGeneratedData.js — it's overwritten every run.

export const cardProfile = {
  "id": "hsbc_visa_platinum",
  "slug": "hsbc-visa-platinum",
  "name": "HSBC Visa Platinum Credit Card",
  "issuer": "HSBC",
  "bucket": "entry",
  "eligibility_notes": "Age 18–65 (salaried) or 25–65 (self-employed). Income: ₹6L/year salaried or ₹12L/year self-employed. Available to residents in 20 serviceable Indian cities.",
  "tags": [
    "travel",
    "airmiles",
    "fuel",
    "dining",
    "shopping"
  ],
  "joining_fee": 0,
  "annual_fee": 0,
  "fees_gst_inclusive": null,
  "waiver_spend_threshold": null,
  "waiver_condition": "Always ₹0 — no joining or annual fee at all, no spend threshold needed. Genuinely fee-free, not a promotional waiver like ixigo AU's.",
  "base_reward_multiplier": 1.33,
  "base_point_value_inr": 0.5,
  "base_is_estimate": 1,
  "forex_markup_percent": 3.5,
  "accelerated_category_rate": null,
  "fees_mitc_url": null,
  "rewards_mitc_url": null,
  "card_type": "credit",
  "network": "Visa",
  "network_tier": "visa_signature",
  "lounge": null,
  "category_rates": [
    { "category": "offline_general", "rate_percent": 0.67, "label": "Offline Shopping / General", "cap_note": "2 Reward Points per ₹150 spent (est. ₹0.50/pt via 2:1 airmile transfer)" },
    { "category": "online_bank_offers", "rate_percent": 0, "label": "Online Instant Bank Offers", "cap_note": "Eligible for HSBC instant bank discounts & airline/hotel transfers" }
  ],
  "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/",
  "last_verified": "2026-12-21",
  "notes": "Lifetime-free open-market card available to residents in 20 serviceable Indian cities (₹6L/yr salaried or ₹12L/yr self-employed). Earns 2 Reward Points per ₹150 (~0.67% est. via 2:1 airmile transfers to Air India, Etihad, British Airways, and Singapore Airlines). 3.5% + GST forex markup. Includes fuel surcharge waiver up to ₹250/month and ₹250/quarter contactless fuel cashback."
};

export const exclusions = [
  {
    "card_id": "hsbc_visa_platinum",
    "category": "fuel",
    "reward_factor": 0,
    "extra_fee_percent": null,
    "extra_fee_cap_inr": null,
    "notes": "Fuel transactions do not earn reward points (eligible for 1% surcharge waiver up to ₹250/month on ₹400–₹4,000 spends).",
    "source_clause": "HSBC Visa Platinum Fuel Benefits & T&C",
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  }
];

export const offers = [
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 5000,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome offer 1: 2,000 reward points for downloading + logging into the HSBC India Mobile Banking app and spending ₹5,000 within the first 30 days of having the card",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  },
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome offer 2: complimentary 3-month Swiggy One membership on card activation",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  },
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 300,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome offer 3: voucher worth up to ₹500 (Amazon Pay / Zomato / Swiggy) on activating the card with a single transaction of ₹300 or more",
    "estimated_value_inr": 500,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  },
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "per_booking",
    "cap_count": 1,
    "value_description": "Welcome offer 4: ₹250 Amazon eGift Card for applying online and completing Video KYC",
    "estimated_value_inr": 250,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  },
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "other",
    "condition_type": "with_spend",
    "spend_threshold": 10000,
    "frequency": "quarterly",
    "cap_count": null,
    "value_description": "₹250 cashback on contactless (tap-and-pay) fuel purchases when spending ₹10,000/quarter on fuel, PLUS a 1% fuel surcharge waiver up to ₹250/month on transactions between ₹400 and ₹4,000.",
    "estimated_value_inr": 250,
    "source_clause": "HSBC Visa Platinum Fuel Contactless Offer T&C (PDF)",
    "source_url": "https://www.hsbc.bank.in/content/dam/hsbc/in/documents/offers/visa-platinum-fuel-contactless-offer-terms-and-conditions.pdf"
  },
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "dining",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": null,
    "value_description": "District by Zomato: 10% off dining, activities, and shopping; buy-one-get-one cinema tickets",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  },
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "other",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "yearly",
    "cap_count": null,
    "value_description": "Visa Signature perks: complimentary 12-month Times Prime subscription (bundles Spotify Premium, Uber One, Discovery+, Moneycontrol Pro, Lenskart Gold); 2x/year complimentary flight seat selection on domestic MakeMyTrip bookings; 15% cashback to MakeMyTrip Wallet for India hotel stays booked with promo code VISASIGNATURE",
    "estimated_value_inr": null,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  },
  {
    "card_id": "hsbc_visa_platinum",
    "offer_type": "movies",
    "condition_type": "flat",
    "spend_threshold": null,
    "frequency": "monthly",
    "cap_count": 2,
    "value_description": "BookMyShow Saturday App offer: Buy 1 Get 1 free up to ₹250 on Saturdays via BMS mobile app",
    "estimated_value_inr": 250,
    "source_url": "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
  }
];
