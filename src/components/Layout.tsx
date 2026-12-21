import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { APP_NAME } from '../theme';
import { CookieBanner } from './CookieBanner';
import './Layout.css';

function SupportIcon() {
  return (
    <svg className="layout__nav-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.45-1.2.9-1.2 1.7" />
      <path d="M12 16.8h.01" />
    </svg>
  );
}

export function Layout() {
  const [cookieReopenSignal, setCookieReopenSignal] = useState(0);

  return (
    <div className="layout">
      <header className="layout__header">
        <div className="layout__header-inner">
          <NavLink to="/" className="layout__brand" end>
            <img
              className="layout__brand-mark"
              src="/logo.png"
              alt={`${APP_NAME} logo`}
              width={40}
              height={40}
            />

            <span className="layout__brand-name">{APP_NAME}</span>
          </NavLink>
          <nav className="layout__nav" aria-label="Site">
            <NavLink
            id="support"
              to="/support"
              aria-label="Support"
              title="Support"
              className={({ isActive }) =>
                `layout__nav-link layout__nav-link--icon${isActive ? ' layout__nav-link--active' : ''}`
              }
            >
              <SupportIcon />
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="layout__main">
        <Outlet />
      </main>

      <footer className="layout__footer">
        <div className="layout__footer-inner">
          <p className="layout__footer-brand">{APP_NAME}</p>
          <p className="layout__footer-meta">
            Plan once. Enjoy all week. · © {new Date().getFullYear()}
          </p>
          <nav className="layout__footer-links" aria-label="Footer">
            <a id="footer-get-app" href="/#get-the-app">
              Get the app
            </a>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/support">Support</NavLink>
            <NavLink to="/user-agreement">User Agreement</NavLink>
            <button
              id="footer-cookie-settings"
              type="button"
              className="layout__footer-cookie"
              onClick={() => setCookieReopenSignal((n) => n + 1)}
            >
              Cookie settings
            </button>
          </nav>
        </div>
      </footer>

      <CookieBanner reopenSignal={cookieReopenSignal} />
    </div>
  );
}
