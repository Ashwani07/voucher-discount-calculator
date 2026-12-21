// js/affiliateConfig.js
// Single source of truth for card application / referral / affiliate links.
// Update partner URLs, UTM parameters, or sub-IDs here without editing HTML templates.

export const AFFILIATE_DEFAULTS = {
  enabled: true,
  utmSource: 'vouchwise',
  utmMedium: 'web'
};

// Keep in sync with CARD_ID_ALIASES in walletCheatSheetCalc.js
const ID_ALIASES = {
  hdfc_infinia: 'hdfc_infinia_metal',
  hdfc_swiggy: 'hdfc_swiggy_black',
  icici_times: 'icici_times_black',
  kotak_airplus: 'kotak_air_plus',
  kotak_solitare: 'kotak_solitaire',
  scapia: 'federal_scapia',
  hsbc_visaplatinum: 'hsbc_visa_platinum',
  hsbc_travelone: 'hsbc_travel_one',
  hdfc_diners_black: 'hdfc_diners_black_metal'
};

export function resolveAffiliateCardId(rawId) {
  if (!rawId || typeof rawId !== 'string') return '';
  return ID_ALIASES[rawId] || rawId;
}

/**
 * Centralized card affiliate/apply registry keyed by canonical cardCompareEntries ID.
 * - status: 'active' | 'invite_only' | 'closed'
 * - kind: 'affiliate' | 'referral' | 'direct'
 * - url: relative /out/... route (managed in routes.json) or full https:// partner URL
 * - subIdParam: optional query param name used by affiliate networks (e.g. 'subid', 'aff_sub')
 */
export const CARD_AFFILIATES = {
  amex_platinum_travel: {
    status: 'active',
    kind: 'referral',
    url: '/out/apply-amex-platinum-reserve',
    ctaLabel: 'Apply via Referral',
    eligibilityHint: 'Salaried/self-employed ≥₹6L/yr'
  },
  amex_mrcc: {
    status: 'active',
    kind: 'referral',
    url: '/out/apply-amex-platinum-reserve',
    ctaLabel: 'Apply via Referral',
    eligibilityHint: 'Salaried/self-employed ≥₹6L/yr'
  },
  axis_horizon: {
    status: 'active',
    kind: 'referral',
    url: '/out/apply-axis-horizon',
    ctaLabel: 'Check Eligibility'
  },
  axis_atlas: {
    status: 'active',
    kind: 'direct',
    url: 'https://www.axisbank.com/retail/cards/credit-card/axis-bank-atlas-credit-card',
    ctaLabel: 'Check Eligibility'
  },
  federal_scapia: {
    status: 'active',
    kind: 'referral',
    url: '/out/apply-scapia',
    ctaLabel: 'Apply (LTF)',
    eligibilityHint: 'Zero forex • Lifetime Free'
  },
  hdfc_diners_black_metal: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-hdfc-dbm',
    ctaLabel: 'Check Eligibility'
  },
  hdfc_infinia_metal: {
    status: 'invite_only',
    kind: 'direct',
    url: null,
    ctaLabel: 'Invite Only'
  },
  hdfc_regalia_gold: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-hdfc-regalia-gold',
    ctaLabel: 'Check Eligibility'
  },
  hdfc_swiggy_black: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-hdfc-swiggy',
    ctaLabel: 'Check Eligibility'
  },
  hsbc_live_plus: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-hsbc-liveplus',
    ctaLabel: 'Check Eligibility'
  },
  hsbc_liveplus: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-hsbc-liveplus',
    ctaLabel: 'Check Eligibility'
  },
  hsbc_premier: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-hsbc-premier',
    ctaLabel: 'Check Eligibility'
  },
  hsbc_travel_one: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-hsbc-travelone',
    ctaLabel: 'Check Eligibility'
  },
  icici_amazon: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-icici-amazon',
    ctaLabel: 'Apply (LTF)'
  },
  icici_times_black: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-icici-times',
    ctaLabel: 'Check Eligibility'
  },
  sbi_cashback: {
    status: 'active',
    kind: 'direct',
    url: '/out/apply-sbi-cashback',
    ctaLabel: 'Apply Online',
    eligibilityHint: '5% online cashback'
  }
};

function appendTrackingParams(rawUrl, cardId, placement, subIdParam) {
  if (!rawUrl) return null;
  const isRelative = rawUrl.startsWith('/');
  const base = isRelative ? 'https://vouchwise.in' : undefined;
  let parsed;
  try {
    parsed = new URL(rawUrl, base);
  } catch {
    return rawUrl;
  }

  if (!parsed.searchParams.has('utm_source')) {
    parsed.searchParams.set('utm_source', AFFILIATE_DEFAULTS.utmSource);
  }
  if (!parsed.searchParams.has('utm_medium')) {
    parsed.searchParams.set('utm_medium', AFFILIATE_DEFAULTS.utmMedium);
  }
  if (placement && !parsed.searchParams.has('utm_campaign')) {
    parsed.searchParams.set('utm_campaign', placement);
  }
  if (subIdParam && !parsed.searchParams.has(subIdParam)) {
    parsed.searchParams.set(subIdParam, `${placement}_${cardId}`);
  }

  return isRelative ? `${parsed.pathname}${parsed.search}` : parsed.toString();
}

/**
 * Resolve affiliate/apply metadata for any card ID.
 * Falls back to `fallbackSourceUrl` (e.g. cardProfile.source_url) when the card
 * is not explicitly listed as invite_only/closed in CARD_AFFILIATES.
 */
export function getCardApplyMeta(rawCardId, placement = 'web', fallbackSourceUrl = null) {
  const cardId = resolveAffiliateCardId(rawCardId);
  const entry = CARD_AFFILIATES[cardId];

  if (!AFFILIATE_DEFAULTS.enabled) {
    return { cardId, status: 'none', url: null, ctaLabel: '', kind: null };
  }

  if (entry) {
    if (entry.status === 'invite_only' || entry.status === 'closed') {
      return {
        cardId,
        status: entry.status,
        kind: entry.kind || 'direct',
        url: null,
        ctaLabel: entry.ctaLabel || (entry.status === 'invite_only' ? 'Invite Only' : 'Closed'),
        eligibilityHint: entry.eligibilityHint || ''
      };
    }

    const rawUrl = entry.url || fallbackSourceUrl;
    return {
      cardId,
      status: rawUrl ? 'active' : 'none',
      kind: entry.kind || 'direct',
      url: appendTrackingParams(rawUrl, cardId, placement, entry.subIdParam),
      ctaLabel: entry.ctaLabel || 'Check Eligibility',
      eligibilityHint: entry.eligibilityHint || ''
    };
  }

  if (fallbackSourceUrl && fallbackSourceUrl.startsWith('https://')) {
    return {
      cardId,
      status: 'active',
      kind: 'direct',
      url: appendTrackingParams(fallbackSourceUrl, cardId, placement, null),
      ctaLabel: 'Check Eligibility',
      eligibilityHint: ''
    };
  }

  return { cardId, status: 'none', url: null, ctaLabel: '', kind: null };
}
