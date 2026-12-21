const CONSENT_KEY = 'wedine-cookie-consent';
export const GTM_ID = 'GTM-5WDN3PNH';

export type CookieConsent = 'accepted' | 'rejected';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function getCookieConsent(): CookieConsent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    if (value === 'accepted' || value === 'rejected') return value;
  } catch {
    // private mode / blocked storage
  }
  return null;
}

export function setCookieConsent(consent: CookieConsent) {
  try {
    localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    // ignore
  }

  if (consent === 'accepted') {
    loadGoogleTagManager();
  }
}

export function loadGoogleTagManager() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('gtm-script')) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'gtm.start': Date.now(),
    event: 'gtm.js',
  });

  const script = document.createElement('script');
  script.id = 'gtm-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

export function initAnalyticsFromConsent() {
  if (getCookieConsent() === 'accepted') {
    loadGoogleTagManager();
  }
}
