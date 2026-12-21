import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getCookieConsent,
  initAnalyticsFromConsent,
  setCookieConsent,
  type CookieConsent,
} from '../lib/analytics';
import './CookieBanner.css';

type CookieBannerProps = {
  reopenSignal?: number;
};

export function CookieBanner({ reopenSignal = 0 }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    initAnalyticsFromConsent();
    setVisible(getCookieConsent() === null);
  }, []);

  useEffect(() => {
    if (reopenSignal > 0) setVisible(true);
  }, [reopenSignal]);

  function choose(consent: CookieConsent) {
    setCookieConsent(consent);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-body"
    >
      <div className="cookie-banner__inner">
        <div className="cookie-banner__copy">
          <p id="cookie-banner-title" className="cookie-banner__title">
            Cookies &amp; analytics
          </p>
          <p id="cookie-banner-body" className="cookie-banner__body">
            We use Google Tag Manager and Google Analytics to understand how this site is used.
            These tools set cookies only if you accept. See our{' '}
            <Link to="/privacy">Privacy Policy</Link> for more detail.
          </p>
        </div>
        <div className="cookie-banner__actions">
          <button
            id="cookie-reject"
            type="button"
            className="btn btn--outline cookie-banner__btn"
            onClick={() => choose('rejected')}
          >
            Reject
          </button>
          <button
            id="cookie-accept"
            type="button"
            className="btn btn--primary cookie-banner__btn"
            onClick={() => choose('accepted')}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
