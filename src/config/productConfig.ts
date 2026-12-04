/**
 * Configuração centralizada do produto — Desafio Meta Proteica em 7 Dias
 * Identidade visual, foto oficial e imagens reais sincronizadas com o app digital.
 */

export type TestimonialItem = {
  id: string;
  participantName?: string;
  context?: string;
  quote?: string;
  photoUrl?: string;
  whatsappPrintUrl?: string;
  whatsappPrintAlt?: string;
};

export interface ProductConfig {
  productName: string;
  specialistName: string;
  specialistRole: string;
  referencePriceCents: number;
  salePriceCents: number;
  checkoutUrl: string;
  nutritionist: {
    photoUrl: string;
    photoAlt: string;
    crn: string;
    authorityHighlights: string[];
  };
  screenshots: {
    heroMockupUrl: string;
    calculatorUrl: string;
    lessonsUrl: string;
    missionsUrl: string;
    proteinTableUrl: string;
  };
  appAssets: {
    welcomeBannerUrl: string;
    balancedPlateUrl: string;
    day1BannerUrl: string;
    day2BannerUrl: string;
    day5BannerUrl: string;
    day7BannerUrl: string;
    closingBannerUrl: string;
    foods: {
      chickenShredded: string;
      boiledEgg: string;
      cottage: string;
      yogurt: string;
      chickenFillet: string;
      salmon: string;
      snack: string;
      proteinPowder: string;
    };
  };
  bonusCovers: {
    snacksUrl: string;
    drinksUrl: string;
    hundredGramsUrl: string;
    substitutionsUrl: string;
  };
  testimonials: TestimonialItem[];
  support: {
    contactLabel: string;
    contactHref: string;
    privacyPolicyUrl: string;
    termsOfUseUrl: string;
  };
  tracking: {
    metaPixelId: string;
    ga4MeasurementId: string;
    requireConsentBeforeInit: boolean;
  };
}

export const PRODUCT_CONFIG: ProductConfig = {
  productName: 'Desafio Meta Proteica em 7 Dias',
  specialistName: 'Nutricionista Andreia Vaz',
  specialistRole: 'Nutricionista especialista em emagrecimento feminino.',
  referencePriceCents: 9700,
  salePriceCents: 2700,
  checkoutUrl: 'https://chk.eduzz.com/R9JXQ4XP0X',
  nutritionist: {
    photoUrl: '/assets/app/andreia_vaz_oficial.jpg',
    photoAlt: 'Fotografia oficial da Nutricionista Andreia Vaz',
    crn: '',
    authorityHighlights: [],
  },
  screenshots: {
    heroMockupUrl: '',
    calculatorUrl: '',
    lessonsUrl: '',
    missionsUrl: '',
    proteinTableUrl: '',
  },
  appAssets: {
    welcomeBannerUrl: '/assets/app/capa_boas_vindas.png',
    balancedPlateUrl: '/assets/app/prato_equilibrado.png',
    day1BannerUrl: '/assets/app/desafio_1.png',
    day2BannerUrl: '/assets/app/desafio_2.png',
    day5BannerUrl: '/assets/app/desafio_5.png',
    day7BannerUrl: '/assets/app/desafio_7.png',
    closingBannerUrl: '/assets/app/encerramento.png',
    foods: {
      chickenShredded: '/assets/app/alimento_frango.png',
      boiledEgg: '/assets/app/alimento_ovo.png',
      cottage: '/assets/app/alimento_cottage.png',
      yogurt: '/assets/app/alimento_iogurte.png',
      chickenFillet: '/assets/app/alimento_file_frango.png',
      salmon: '/assets/app/alimento_salmao.png',
      snack: '/assets/app/alimento_snack.png',
      proteinPowder: '/assets/app/alimento_po.png',
    },
  },
  bonusCovers: {
    snacksUrl: '',
    drinksUrl: '',
    hundredGramsUrl: '',
    substitutionsUrl: '',
  },
  testimonials: [
    {
      id: 'whatsapp-print-1',
      whatsappPrintUrl: '/assets/aistudio/image_3f0dcc22.png',
      whatsappPrintAlt:
        'Print de mensagem no WhatsApp elogiando a praticidade de ter aulas, missões e calculadora de proteína no mesmo aplicativo pelo celular',
    },
    {
      id: 'whatsapp-print-2',
      whatsappPrintUrl: '/assets/aistudio/image_241fb3e1.png',
      whatsappPrintAlt:
        'Print de mensagem no WhatsApp relatando facilidade para distribuir melhor a proteína nas refeições e fazer substituições sem complicar a alimentação',
    },
    {
      id: 'whatsapp-print-3',
      whatsappPrintUrl: '/assets/aistudio/image_694d2f43.png',
      whatsappPrintAlt:
        'Print de mensagem no WhatsApp destacando a tabela de alimentos, sugestões de lanches, substituições e uso prático até no supermercado',
    },
  ],
  support: {
    contactLabel: '',
    contactHref: '',
    privacyPolicyUrl: '',
    termsOfUseUrl: '',
  },
  tracking: {
    metaPixelId: '1407604213914859',
    ga4MeasurementId: '',
    requireConsentBeforeInit: false,
  },
};

export function formatBRL(cents: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

const ALLOWED_UTM_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'src',
  'sck',
] as const;

export function buildCheckoutUrl(): string {
  const base = PRODUCT_CONFIG.checkoutUrl;
  if (typeof window === 'undefined') {
    return base;
  }

  try {
    const currentParams = new URLSearchParams(window.location.search);
    const targetUrl = new URL(base);

    for (const key of ALLOWED_UTM_PARAMS) {
      const value = currentParams.get(key);
      if (value && value.trim().length > 0 && value.length <= 120) {
        targetUrl.searchParams.set(key, value.trim());
      }
    }

    return targetUrl.toString();
  } catch {
    return base;
  }
}
