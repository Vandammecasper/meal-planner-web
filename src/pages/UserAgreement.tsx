import { Link } from 'react-router-dom';
import { LegalPage, Section } from '../components/LegalPage';
import { APP_NAME, LAST_UPDATED, SUPPORT_EMAIL } from '../theme';

export function UserAgreement() {
  return (
    <LegalPage
      title="User Agreement"
      subtitle={`These terms govern your use of ${APP_NAME}. By creating an account or using the App, you agree to them.`}
      updated={LAST_UPDATED}
    >
      <Section title="Agreement">
        <p>
          This User Agreement is a contract between you and the operator of {APP_NAME} (“we”,
          “us”). If you do not agree, do not use the App.
        </p>
        <p>
          Your use of the App is also subject to our{' '}
          <Link to="/privacy">Privacy Policy</Link>, which explains how we handle personal
          information.
        </p>
      </Section>

      <Section title="The service">
        <p>
          {APP_NAME} provides tools to save meals (including bulk import from an Excel or CSV file
          you provide, and Premium AI import from a URL, text, or photo), plan meals for your
          household by day or month, belong to more than one household and switch between them,
          share planning with invited family members, share individual meals via link, track
          grocery needs, scan product barcodes while shopping, continue as a guest, choose Light,
          Dark, or Automatic appearance, and — on supported devices — show plan summaries and an
          interactive groceries list on the home screen. Features may change over time as we
          improve the App.
        </p>
        <p>
          {APP_NAME} Premium features — including AI meal import, Automatic theme, automatic
          widget appearance, and an interactive groceries widget — may be unlocked through a paid
          plan for an individual account or a household, subject to the store’s billing terms.
        </p>
      </Section>

      <Section title="Accounts">
        <ul>
          <li>You must provide accurate information when you create a profile.</li>
          <li>You are responsible for keeping your sign-in credentials secure.</li>
          <li>
            You must be old enough to use the App under the laws of your country (and at least 13
            where that is the applicable minimum).
          </li>
          <li>
            Guest accounts are temporary convenience accounts. Convert to a full account if you
            want a lasting identity and recovery options.
          </li>
          <li>
            We may suspend or terminate accounts that violate these terms or that put other users
            or the service at risk.
          </li>
        </ul>
      </Section>

      <Section title="Households and shared content">
        <p>
          When you join a household, other members can see shared meals, plans, grocery data, and
          profile details needed for collaboration. You may belong to more than one household at
          the same time and switch between them in the App; members of one household do not see
          another household’s content unless you share it with them. Admins can invite or remove
          members and change certain household settings. Private plan entries are intended to be
          visible only to the person who planned them in the App, but they are stored with
          household data so they can sync across that person’s devices. Meal share links let
          recipients view that meal so they can add it to their own library. If you turn on full
          meal sharing, household members may edit recipes you share under the rules shown in the
          App.
        </p>
        <p>
          You are responsible for the content you add (meal names, ingredients, notes, imported
          files, and similar text). Do not post unlawful, abusive, or infringing content, and do
          not attempt to access another household’s data without permission.
        </p>
      </Section>

      <Section title="Device features and third parties">
        <p>
          Barcode scanning uses your device camera, with your permission, to read product codes.
          Looking up a product name may send the barcode to Open Food Facts, an independent public
          database. Camera access is optional; refusing it only turns off scanning.
        </p>
        <p>
          Home-screen widgets, where available, show meal names from your plan on the device. Push
          notifications, if you allow them, may alert you to events such as family invites. The App
          also uses service providers described in our{' '}
          <Link to="/privacy">Privacy Policy</Link> (including cloud hosting and product
          analytics) to operate the service.
        </p>
        <p>
          When you use Premium AI import, content you submit may be processed by our import
          service and AI providers to draft a meal. With Automatic theme, optional location access
          may be used only to estimate sunrise and sunset.
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>You agree not to:</p>
        <ul>
          <li>Misuse the App, probe its systems, or disrupt service for others</li>
          <li>Impersonate someone else or misrepresent your affiliation</li>
          <li>Use the App for anything illegal</li>
          <li>Scrape, reverse engineer, or redistribute the App except as allowed by law</li>
          <li>
            Abuse import, sharing, or other tools in a way that overloads the service or harms
            other users
          </li>
        </ul>
      </Section>

      <Section title="Intellectual property">
        <p>
          The App, including its design, branding, and software, is owned by us or our licensors.
          You keep ownership of the meal and planning content you create. You grant us a limited
          license to host and display that content solely to operate the service for you and your
          household.
        </p>
      </Section>

      <Section title="Disclaimers">
        <p>
          The App is provided “as is” and “as available.” Meal plans, grocery lists, meal
          suggestions, barcode lookups, and AI-imported drafts are tools to help you organize
          cooking; they are not professional dietary, medical, or allergen advice, and product
          matches or AI drafts may be incomplete or incorrect. You are responsible for checking
          ingredients and suitability for your household.
        </p>
        <p>
          To the fullest extent permitted by law, we disclaim warranties of merchantability, fitness
          for a particular purpose, and non-infringement. We do not guarantee uninterrupted or
          error-free operation. Beta builds may change or remove features without notice.
        </p>
      </Section>

      <Section title="Limitation of liability">
        <p>
          To the fullest extent permitted by law, we are not liable for indirect, incidental,
          special, consequential, or punitive damages, or for lost data, profits, or goodwill,
          arising from your use of the App. Our total liability for any claim relating to the App
          will not exceed the greater of (a) the amount you paid us for the App in the 12 months
          before the claim, or (b) zero if the App is provided free of charge.
        </p>
        <p>
          Some jurisdictions do not allow certain limitations; in those places, our liability is
          limited to the maximum extent permitted by law.
        </p>
      </Section>

      <Section title="Termination">
        <p>
          You may stop using the App at any time and may delete your account in Account settings.
          We may stop providing the App or suspend access if needed for maintenance, legal, or
          security reasons. You can manage or cancel paid Premium subscriptions through your Apple
          or Google account settings as described by the store.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          We may update these terms. When we do, we will revise the “Last updated” date on this
          page. If you continue using the App after changes take effect, you accept the updated
          terms.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about this agreement:{' '}
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${APP_NAME} – User Agreement`)}`}
          >
            {SUPPORT_EMAIL}
          </a>
        </p>
        <p>
          Support:{' '}
          <Link to="/support">Support page</Link>
        </p>
      </Section>
    </LegalPage>
  );
}
