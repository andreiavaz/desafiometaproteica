import { PRODUCT_CONFIG } from '../config/productConfig';

type FbqFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: FbqFunction;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: FbqFunction;
    _fbq?: FbqFunction;
  }
}

let trackingInitialized = false;

/**
 * Inicializa Google Analytics 4 e Meta Pixel quando configurados.
 */
export function initTrackingIfConsented(hasUserConsent = false): void {
  if (
    trackingInitialized ||
    typeof window === 'undefined' ||
    typeof document === 'undefined'
  ) {
    return;
  }

  const { metaPixelId, ga4MeasurementId, requireConsentBeforeInit } =
    PRODUCT_CONFIG.tracking;

  if (requireConsentBeforeInit && !hasUserConsent) {
    return;
  }

  trackingInitialized = true;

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

  const cleanPixelId = metaPixelId.trim();
  if (cleanPixelId.length > 0) {
    if (!window.fbq) {
      const fbqStub: FbqFunction = ((...args: unknown[]) => {
        if (fbqStub.callMethod) {
          fbqStub.callMethod(...args);
        } else {
          fbqStub.queue.push(args);
        }
      }) as FbqFunction;

      fbqStub.push = fbqStub;
      fbqStub.loaded = true;
      fbqStub.version = '2.0';
      fbqStub.queue = [];

      window.fbq = fbqStub;
      if (!window._fbq) {
        window._fbq = fbqStub;
      }

      const firstScript = document.getElementsByTagName('script')[0];
      const fbScript = document.createElement('script');
      fbScript.async = true;
      fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
      if (firstScript?.parentNode) {
        firstScript.parentNode.insertBefore(fbScript, firstScript);
      } else {
        document.head.appendChild(fbScript);
      }
    }

    window.fbq('init', cleanPixelId);
    window.fbq('track', 'PageView');
  }
}

export function trackInitiateCheckout(): void {
  if (typeof window === 'undefined' || !window.fbq) {
    return;
  }

  window.fbq('track', 'InitiateCheckout', {
    content_name: PRODUCT_CONFIG.productName,
    value: Number((PRODUCT_CONFIG.salePriceCents / 100).toFixed(2)),
    currency: 'BRL',
  });
}
