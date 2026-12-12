/**
 * Configurable Lead Management & Tracking Settings
 */
export const GOOGLE_APPS_SCRIPT_URL: string =
  import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL?.trim() ||
  'https://script.google.com/macros/s/AKfycbxL-sGWKuj2CE9wLOasEyWuhuZfmzn1Jwf1LlWeriWhGI6fsJEeidei_tnQLCuYFoSU/exec';

export const TRACKING_CONFIG = {
  GA4_MEASUREMENT_ID: import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim() || '',
  GTM_CONTAINER_ID: import.meta.env.VITE_GTM_CONTAINER_ID?.trim() || '',
  GOOGLE_ADS_CONVERSION_ID:
    import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID?.trim() || '',
  GOOGLE_ADS_CONVERSION_LABEL:
    import.meta.env.VITE_GOOGLE_ADS_CONVERSION_LABEL?.trim() || '',
};

export const GOOGLE_SITE_VERIFICATION: string =
  import.meta.env.VITE_GOOGLE_SITE_VERIFICATION?.trim() || '';
