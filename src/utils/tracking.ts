import { PRODUCT_CONFIG } from '../config/productConfig';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Inicialização preparada para Google Analytics 4 e Meta Pixel.
 * Nenhum script externo é carregado enquanto os IDs em PRODUCT_CONFIG.tracking
 * estiverem vazios ou enquanto não houver consentimento explícito configurado.
 */
export function initTrackingIfConsented(hasUserConsent = false): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const { metaPixelId, ga4MeasurementId, requireConsentBeforeInit } =
    PRODUCT_CONFIG.tracking;

  if (requireConsentBeforeInit && !hasUserConsent) {
    return;
  }

  if (ga4MeasurementId.trim().length > 0) {
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      ga4MeasurementId.trim()
    )}`;
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4MeasurementId.trim(), { anonymize_ip: true });
  }

  if (metaPixelId.trim().length > 0) {
    const fbScript = document.createElement('script');
    fbScript.async = true;
    fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(fbScript);

    const fbqFn = (...args: unknown[]) => {
      (fbqFn as unknown as { queue: unknown[] }).queue.push(args);
    };
    (fbqFn as unknown as { queue: unknown[] }).queue = [];
    window.fbq = fbqFn;
    window.fbq('init', metaPixelId.trim());
    window.fbq('track', 'PageView');
  }
}
