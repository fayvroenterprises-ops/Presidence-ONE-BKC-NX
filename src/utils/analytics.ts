import { TRACKING_CONFIG } from '../config/leadConfig';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

let trackingInitialized = false;

export function initializeTracking(): void {
  if (trackingInitialized || typeof window === 'undefined') return;
  trackingInitialized = true;

  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
  }

  const { GA4_MEASUREMENT_ID, GTM_CONTAINER_ID, GOOGLE_ADS_CONVERSION_ID } =
    TRACKING_CONFIG;

  const primaryGtagId = GA4_MEASUREMENT_ID || GOOGLE_ADS_CONVERSION_ID;

  if (primaryGtagId) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`;
    document.head.appendChild(script);

    window.gtag('js', new Date());
    if (GA4_MEASUREMENT_ID) {
      window.gtag('config', GA4_MEASUREMENT_ID);
    }
    if (GOOGLE_ADS_CONVERSION_ID) {
      window.gtag('config', GOOGLE_ADS_CONVERSION_ID);
    }
  }

  if (GTM_CONTAINER_ID) {
    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js',
    });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_CONTAINER_ID)}`;
    document.head.appendChild(gtmScript);
  }
}

function pushEvent(eventName: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

/**
 * Only invoked after a confirmed successful lead submission from Google Apps Script.
 */
export function trackLeadConversion(params: {
  enquiryType: string;
  source: string;
}): void {
  pushEvent('generate_lead', {
    enquiry_type: params.enquiryType,
    lead_source: params.source,
    project_name: 'Presidence One BKC NEX',
    currency: 'INR',
  });

  const { GOOGLE_ADS_CONVERSION_ID, GOOGLE_ADS_CONVERSION_LABEL } =
    TRACKING_CONFIG;

  if (
    typeof window.gtag === 'function' &&
    GOOGLE_ADS_CONVERSION_ID &&
    GOOGLE_ADS_CONVERSION_LABEL
  ) {
    window.gtag('event', 'conversion', {
      send_to: `${GOOGLE_ADS_CONVERSION_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
    });
  }
}

export function trackPhoneClick(phone: string, source: string): void {
  pushEvent('phone_call_click', {
    phone_number: phone,
    click_source: source,
    project_name: 'Presidence One BKC NEX',
  });
}

export function trackBrochureEnquiry(source: string, stage: 'opened' | 'confirmed'): void {
  pushEvent('brochure_enquiry', {
    enquiry_stage: stage,
    click_source: source,
    project_name: 'Presidence One BKC NEX',
  });
}
