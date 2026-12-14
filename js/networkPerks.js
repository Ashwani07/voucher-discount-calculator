// js/networkPerks.js
// Shared network-tier perks lookup for wallet.html.
// Cards specify `network_tier` on cardProfile; wallet.html deduplicates by tier
// across all selected credit & debit cards.

export const NETWORK_PERKS = {
  visa_signature: {
    id: 'visa_signature',
    label: 'Visa Signature',
    checkUrl: 'https://www.visa.co.in/en_in/visa-offers-and-perks/',
    perks: [
      'Visa Luxury Hotel Collection (complimentary night / VIP benefits at select luxury hotels)',
      '24/7 Visa Concierge & Airport Meet & Assist (M&G) discounts',
      'Global travel deals: IHG up to 20% off, Qatar Airways up to 10% off, GigSky eSIM, Hertz Gold Plus'
    ]
  },
  visa_platinum: {
    id: 'visa_platinum',
    label: 'Visa Platinum',
    checkUrl: 'https://www.visa.co.in/en_in/visa-offers-and-perks/',
    perks: [
      'Tap-to-Pay retail promos (More, Shoppers Stop, Lulu & select offline merchants)',
      '20% off International Airport Fast Track / Meet & Assist'
    ]
  },
  mastercard_world: {
    id: 'mastercard_world',
    label: 'Mastercard World',
    checkUrl: 'https://specials.priceless.com/en-in',
    perks: [
      'Check specials.priceless.com/en-in by bank/variant before booking travel or dining',
      'World Golf: up to 4 complimentary rounds/year (1/mo) + 12 complimentary lessons/year (1/mo)',
      'Hotels: "One Night Free" at select ITC / Ascott / Langham properties, GHA Discovery Platinum & IHG Gold fast-track'
    ]
  },
  mastercard_world_elite: {
    id: 'mastercard_world_elite',
    label: 'Mastercard World Elite',
    checkUrl: 'https://specials.priceless.com/en-in',
    perks: [
      'Priceless Specials hotel & dining privileges (check specials.priceless.com/en-in)',
      'World Elite Golf & global luxury hotel status fast-tracks'
    ]
  },
  rupay_select: {
    id: 'rupay_select',
    label: 'RuPay Select / Platinum',
    checkUrl: 'https://www.rupay.co.in/our-cards/rupay-credit/rupay-select',
    perks: [
      'UPI-linkable credit/debit payments (check merchant minimum spend rules)',
      'Periodic RuPay festive & utility bill offers'
    ]
  },
  amex: {
    id: 'amex',
    label: 'American Express',
    checkUrl: 'https://www.americanexpress.com/en-in/benefits/amex-offers/',
    perks: [
      'Amex Offers & dining privileges (check Amex app before high-value spends)',
      'Membership Rewards transfer partners (Marriott Bonvoy, Hilton, airlines) & 24K Gold Collection'
    ]
  }
};
