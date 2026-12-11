import { Link } from 'react-router-dom';
import { LegalPage, Section } from '../components/LegalPage';
import { APP_NAME, SUPPORT_EMAIL } from '../theme';
import './Support.css';

const bugMailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${APP_NAME} – Bug Report`)}`;
const supportMailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${APP_NAME} – Support`)}`;

export function Support() {
  return (
    <LegalPage
      title="Support"
      subtitle={`Get help with ${APP_NAME}, report a problem, or ask a question.`}
    >
      <Section title="Contact us">
        <p>
          The fastest way to reach us is by email. We read every message and aim to reply as soon
          as we can.
        </p>
        <p>
          <a className="support__email-link" href={supportMailto}>
            {SUPPORT_EMAIL}
          </a>
        </p>
        <div className="support__actions">
          <a className="support__button support__button--primary" href={supportMailto}>
            Email support
          </a>
          <a className="support__button" href={bugMailto}>
            Report a bug
          </a>
        </div>
      </Section>

      <Section title="In the app">
        <p>Inside {APP_NAME}, you can also:</p>
        <ul>
          <li>
            Open <strong>Settings → Feature requests</strong> to suggest improvements
          </li>
          <li>
            Open <strong>Settings → Report a bug</strong> to email us with a pre-filled subject
            line
          </li>
          <li>
            Manage your profile, password, and account deletion under <strong>Account</strong>
          </li>
          <li>
            Choose <strong>Light</strong> or <strong>Dark</strong> under Settings → Appearance
          </li>
        </ul>
      </Section>

      <Section title="Common topics">
        <p>
          <strong>Signing in</strong> — Use email and password, Apple Sign-In (on supported
          devices), or continue as a guest. Google Sign-In is not offered in the current beta.
          If you forget a password for an email account, contact support and we will help you
          recover access where possible.
        </p>
        <p>
          <strong>Family invites</strong> — Admins invite members by username. Check Settings for
          pending invites, and make sure the other person has finished profile setup so they have a
          username. You can allow notifications so invite alerts reach your device.
        </p>
        <p>
          <strong>Shared meals and plans</strong> — Non-admin members may submit meals or plan
          changes for approval. Admins review pending items before they appear for everyone. You
          can also plan a private meal only you see, or a one-off (such as a restaurant) without
          saving it to the meal library. From a meal’s detail screen, share a link so someone else
          can open it in the app and add it to their library.
        </p>
        <p>
          <strong>Plan suggestions</strong> — On the Plan tab, empty breakfast, lunch, or dinner
          slots can show a suggested meal from your library. Add it if it fits, or pick something
          else.
        </p>
        <p>
          <strong>Grocery list and scanning</strong> — The shopping list is built from your plan
          for the selected week. Check items off as you shop, and use Hide checked when you want a
          shorter list. On Groceries, you can scan a barcode to match a product to the list.
          Camera permission is required for scanning; if a product is not found, you can still
          check the item off by hand.
        </p>
        <p>
          <strong>Importing meals</strong> — Admins and solo households can import an Excel or CSV
          file of meals from the Meals tab (+ → Excel). Use the in-app template if you are unsure
          of the columns. Manual add is always available.
        </p>
        <p>
          <strong>Widgets</strong> — On iPhone, iPad, and Android you can add Today’s Plan or Plan
          Overview to the home screen. If a widget looks stale, open the app so it can refresh. An
          interactive groceries widget is coming soon and is not available for testers yet.
        </p>
        <p>
          <strong>Print the plan</strong> — On Android, you can export the current week’s plan as a
          PDF from the Plan tab.
        </p>
        <p>
          <strong>Guest sign-in</strong> — Choose Continue as a guest on the sign-in screen to try
          the app without an email account. Create a full account later if you want a lasting
          profile and recovery options.
        </p>
        <p>
          <strong>Coming soon / Premium</strong> — AI meal import, Automatic theme (sunrise /
          sunset), automatic Dark appearance on widgets, and the interactive groceries widget are
          not available to beta testers yet. If you see a Premium screen in the app, treat those
          upgrades as unavailable for now.
        </p>
        <p>
          <strong>Deleting your account</strong> — Go to Account in the App and follow the delete
          account steps. For privacy details, see our{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>
      </Section>

      <Section title="Before you write">
        <p>Including the following helps us help you faster:</p>
        <ul>
          <li>Your username or the email on the account (if any)</li>
          <li>Device type and OS version (for example, iPhone on iOS 18)</li>
          <li>What you were trying to do, and what happened instead</li>
          <li>Screenshots, if they show the problem clearly</li>
        </ul>
      </Section>

      <Section title="Policies">
        <p>
          <Link to="/privacy">Privacy Policy</Link>
          {' · '}
          <Link to="/user-agreement">User Agreement</Link>
        </p>
      </Section>
    </LegalPage>
  );
}
