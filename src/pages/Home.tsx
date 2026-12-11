import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { APP_NAME, SUPPORT_EMAIL, TESTFLIGHT_URL } from '../theme';
import './Home.css';

type ProblemIcon = 'dinner' | 'time' | 'shop' | 'waste';
type AudienceIcon = 'families' | 'health' | 'professionals' | 'students';
type FeatureIcon =
  | 'plan'
  | 'meals'
  | 'import'
  | 'groceries'
  | 'scan'
  | 'share'
  | 'family'
  | 'guest'
  | 'widgets'
  | 'theme'
  | 'print'
  | 'ai'
  | 'auto'
  | 'grocery-widget';

const problems: { icon: ProblemIcon; title: string; body: string }[] = [
  {
    icon: 'dinner',
    title: 'Tired of asking “what’s for dinner?”',
    body: 'The question comes around every evening, and nobody has a good answer until it is already late.',
  },
  {
    icon: 'time',
    title: 'Spending too much time deciding what to cook',
    body: 'You scroll recipes, debate options, and still default to whatever is fastest.',
  },
  {
    icon: 'shop',
    title: 'Buying groceries without a clear plan',
    body: 'You walk the aisles guessing, pick up extras, and still miss what you actually need for the week.',
  },
  {
    icon: 'waste',
    title: 'Letting ingredients go to waste',
    body: 'You buy more than you need, forget what is already at home, and food gets thrown out unused.',
  },
];

const features: { icon: FeatureIcon; title: string; body: string }[] = [
  {
    icon: 'plan',
    title: 'Plan by day or month',
    body: 'Map breakfast, lunch, and dinner, swipe between weeks, and move meals when plans change. Empty slots can suggest a meal from your library. Set servings per day, or hide meal slots you do not use.',
  },
  {
    icon: 'meals',
    title: 'Build a meal library',
    body: 'Save recipes with ingredients, instructions, cook time, servings, categories, food types, and kitchens. Search and filter so you can find the right meal fast.',
  },
  {
    icon: 'share',
    title: 'Share meals via link',
    body: 'Send a recipe with a link. Recipients open it in the app and can add it to their own meal library without retyping ingredients.',
  },
  {
    icon: 'import',
    title: 'Import meals in bulk',
    body: 'Admins and solo households can import many recipes at once from an Excel or CSV file, including a downloadable template.',
  },
  {
    icon: 'groceries',
    title: 'A list from your plan',
    body: 'Ingredients from planned meals are combined and scaled to how many people you cook for. Group them together or by meal, add extras, check items off as you shop, and hide checked items when you want a cleaner list.',
  },
  {
    icon: 'scan',
    title: 'Scan while you shop',
    body: 'Use the camera to scan product barcodes. The app looks up the product and matches it to your grocery list so you can check it off on the spot.',
  },
  {
    icon: 'family',
    title: 'Cook as a household',
    body: 'Invite people by username to share one plan. Admins can review new meals and plan changes. Plan a private meal only you see, or a one-off like takeout without saving it to the library.',
  },
  {
    icon: 'guest',
    title: 'Try as a guest',
    body: 'Continue as a guest to explore planning, your meal library, and groceries without creating an account first. Sign up later when you want a lasting profile.',
  },
  {
    icon: 'widgets',
    title: 'Home screen widgets',
    body: 'On iPhone, iPad, and Android, add Today’s Plan or Plan Overview to see the day’s meals and a month calendar without opening the app.',
  },
  {
    icon: 'theme',
    title: 'Light and dark',
    body: 'Pick Light or Dark in Settings so the app matches how you like to cook — day or night.',
  },
  {
    icon: 'print',
    title: 'Print the week (Android)',
    body: 'On Android, export the current week’s plan as a PDF you can print or share.',
  },
];

const comingSoonFeatures: { icon: FeatureIcon; title: string; body: string }[] = [
  {
    icon: 'ai',
    title: 'AI meal import',
    body: 'Turn a recipe URL, pasted text, or a photo into a draft meal you can edit and save — without typing everything by hand.',
  },
  {
    icon: 'auto',
    title: 'Automatic theme',
    body: 'Follow sunrise and sunset at your location so the app switches between light and dark with the day.',
  },
  {
    icon: 'auto',
    title: 'Automatic widget look',
    body: 'Let Today’s Plan and Plan Overview follow Automatic or Dark appearance on the home screen.',
  },
  {
    icon: 'grocery-widget',
    title: 'Interactive groceries widget',
    body: 'Check off shopping items from a home-screen groceries widget without opening the app.',
  },
];

const weekSteps = [
  {
    step: '1',
    title: 'Plan the week',
    body: 'Put breakfast, lunch, and dinner on the calendar. Use a suggestion for an empty slot, keep a meal private, or add a one-off like takeout.',
  },
  {
    step: '2',
    title: 'Shop the list',
    body: 'Ingredients from the plan become a grocery list, scaled to how many you cook for. Scan products in the aisle, check them off, and hide checked items as you go.',
  },
  {
    step: '3',
    title: 'Share and stay aligned',
    body: 'Share recipes via link, cook from one household plan, and glance at today’s meals on a home-screen widget.',
  },
] as const;

const audiences: { icon: AudienceIcon; title: string; body: string }[] = [
  {
    icon: 'families',
    title: 'Families',
    body: 'Share one household plan, invite people by username, and keep everyone clear on what’s for dinner.',
  },
  {
    icon: 'health',
    title: 'Health-conscious cooks',
    body: 'Save meals with categories and food types, then plan breakfast, lunch, and dinner around how you actually like to eat.',
  },
  {
    icon: 'professionals',
    title: 'Busy professionals',
    body: 'Decide the week once, shop from a list that matches it, and skip the nightly scramble.',
  },
  {
    icon: 'students',
    title: 'Students',
    body: 'Plan a simple week, shop from one list, and skip last-minute shops that empty the budget. Try the app as a guest first.',
  },
];
const legalCards = [
  {
    to: '/privacy',
    title: 'Privacy Policy',
    body: 'How we collect, use, and protect your account, household, and meal data.',
  },
  {
    to: '/support',
    title: 'Support',
    body: `Get help, report a bug, or reach the ${APP_NAME} team.`,
  },
  {
    to: '/user-agreement',
    title: 'User Agreement',
    body: `The terms that apply when you use the ${APP_NAME} app.`,
  },
] as const;


function AudienceGlyph({ icon }: { icon: AudienceIcon }) {
  switch (icon) {
    case 'families':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="8" r="2.4" />
          <circle cx="16" cy="9" r="2" />
          <path d="M4.5 18.5c.6-3 2.6-4.7 4.5-4.7s3.9 1.7 4.5 4.7M13.2 13.9c1.7-.2 3.6 1.2 4.3 4.1" />
        </svg>
      );
    case 'health':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 19.5S4.5 14.2 4.5 9.9A3.7 3.7 0 0 1 12 7.6 3.7 3.7 0 0 1 19.5 9.9C19.5 14.2 12 19.5 12 19.5Z" />
        </svg>
      );
    case 'professionals':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="8" width="16" height="11.5" rx="2" />
          <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M4 13h16" />
        </svg>
      );
    case 'students':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 6.8C6.6 5.7 8.8 5.7 12 7.2c3.2-1.5 5.4-1.5 7.5-.4v10.6c-2.1-1.1-4.3-1.1-7.5.4-3.2-1.5-5.4-1.5-7.5-.4V6.8Z" />
          <path d="M12 7.2v10.6" />
        </svg>
      );
  }
}

function ProblemGlyph({ icon }: { icon: ProblemIcon }) {
  switch (icon) {
    case 'dinner':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 7.2A3.2 3.2 0 0 1 8.2 4h7.6A3.2 3.2 0 0 1 19 7.2v5.1A3.2 3.2 0 0 1 15.8 15.5H11L7 19v-3.5H8.2A3.2 3.2 0 0 1 5 12.3V7.2Z" />
          <path d="M12 7.4c.85 0 1.45.52 1.45 1.28 0 .66-.38 1-.9 1.28-.4.22-.55.42-.55.82M12 12.4h.01" />
        </svg>
      );
    case 'time':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4.2L15.2 15" />
        </svg>
      );
    case 'shop':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 7h15l-1.4 8.2A2.5 2.5 0 0 1 16.15 17.5H9.4A2.5 2.5 0 0 1 6.95 15.2L5 7Z" />
          <path d="M8 7 9.2 4.5h3.1M8.5 20.5h.01M16 20.5h.01" />
        </svg>
      );
    case 'waste':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.5c-4 0-7-3.1-7-7.1C5 8.6 12 3.5 12 3.5s7 5.1 7 9.9c0 4-3 7.1-7 7.1Z" />
          <path d="M12 3.5C12 3.5 11.1 7.2 8.6 8.8" />
        </svg>
      );
  }
}

function FeatureGlyph({ icon }: { icon: FeatureIcon }) {
  switch (icon) {
    case 'plan':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="3" />
          <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
        </svg>
      );
    case 'meals':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 4v16M5.5 4v6.5a2.5 2.5 0 0 0 5 0V4M16 4v16M16 4c2.2 2 2.2 6 0 8" />
        </svg>
      );
    case 'import':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 3.5H8A2.5 2.5 0 0 0 5.5 6v12A2.5 2.5 0 0 0 8 20.5h8A2.5 2.5 0 0 0 18.5 18V8.5L14 3.5Z" />
          <path d="M14 3.5V8.5h4.5M12 11.5v6M9.5 15 12 17.5 14.5 15" />
        </svg>
      );
    case 'groceries':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 7h15l-1.4 8.2A2.5 2.5 0 0 1 16.15 17.5H9.4A2.5 2.5 0 0 1 6.95 15.2L5 7Z" />
          <path d="M8 7 9.2 4.5h3.1M8.5 20.5h.01M16 20.5h.01" />
        </svg>
      );
    case 'scan':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 8.5V6A1.5 1.5 0 0 1 6 4.5h2.5M15.5 4.5H18A1.5 1.5 0 0 1 19.5 6v2.5M4.5 15.5V18A1.5 1.5 0 0 0 6 19.5h2.5M15.5 19.5H18A1.5 1.5 0 0 0 19.5 18v-2.5M8 12h8" />
        </svg>
      );
    case 'share':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="18" cy="5.5" r="2.2" />
          <circle cx="6" cy="12" r="2.2" />
          <circle cx="18" cy="18.5" r="2.2" />
          <path d="M8.1 10.9 15.9 6.6M8.1 13.1 15.9 17.4" />
        </svg>
      );
    case 'family':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="8" r="2.4" />
          <circle cx="16" cy="9" r="2" />
          <path d="M4.5 18.5c.6-3 2.6-4.7 4.5-4.7s3.9 1.7 4.5 4.7M13.2 13.9c1.7-.2 3.6 1.2 4.3 4.1" />
        </svg>
      );
    case 'guest':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="3" />
          <path d="M5.5 19.5c.9-3.4 3.2-5.2 6.5-5.2s5.6 1.8 6.5 5.2" />
          <path d="M16.5 5.5 19 8l-2.5 2.5" />
        </svg>
      );
    case 'widgets':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.6" />
          <rect x="13" y="3.5" width="7.5" height="7.5" rx="1.6" />
          <rect x="3.5" y="13" width="7.5" height="7.5" rx="1.6" />
          <rect x="13" y="13" width="7.5" height="7.5" rx="1.6" />
        </svg>
      );
    case 'theme':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6" />
        </svg>
      );
    case 'print':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 9V4.5h10V9M7 17.5H5.5A2 2 0 0 1 3.5 15.5v-5A2 2 0 0 1 5.5 8.5h13a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H17" />
          <rect x="7" y="14.5" width="10" height="5.5" rx="1" />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3.5 13.6 8.4 18.5 10 13.6 11.6 12 16.5 10.4 11.6 5.5 10 10.4 8.4 12 3.5Z" />
          <path d="M18.5 14.5 19.2 16.8 21.5 17.5 19.2 18.2 18.5 20.5 17.8 18.2 15.5 17.5 17.8 16.8 18.5 14.5Z" />
        </svg>
      );
    case 'auto':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Z" />
          <path d="M12 4.5v15A7.5 7.5 0 0 0 12 4.5Z" />
        </svg>
      );
    case 'grocery-widget':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="17" rx="3" />
          <path d="M8 8.5h8M8 12.5h5.5M8.5 16.5 10.2 18l3.3-3.5" />
        </svg>
      );
  }
}

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function AndroidGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.6 9.48 19.44 6.3a.62.62 0 0 0-.26-.85.63.63 0 0 0-.83.22l-1.88 3.24a8.86 8.86 0 0 0-8.94 0L5.65 5.67a.63.63 0 0 0-.87-.2.62.62 0 0 0-.22.83L6.4 9.48C3.3 11.25 1.28 14.44 1 18h22c-.28-3.56-2.3-6.75-5.4-8.52ZM7 15.25A1.25 1.25 0 1 1 7 12.75 1.25 1.25 0 0 1 7 15.25Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    </svg>
  );
}

function androidRequestMailto(playStoreEmail: string) {
  const subject = `${APP_NAME} – Android closed testing request`;
  const body = [
    'Hello,',
    '',
    `I would like to join the ${APP_NAME} Android closed test.`,

    '',
    `My Play Store email: ${playStoreEmail}`,
    '',
    'Thank you in advance for your help!',
    'Best regards,',
  ].join('\n');

  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function GetTheApp() {
  const [androidOpen, setAndroidOpen] = useState(false);
  const [playStoreEmail, setPlayStoreEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleAndroidSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = playStoreEmail.trim();
    if (!email) return;

    window.location.href = androidRequestMailto(email);
    setSubmitted(true);
  }

  function toggleAndroid() {
    setAndroidOpen((open) => {
      if (open) setSubmitted(false);
      return !open;
    });
  }

  return (
    <div className="home__get-app" id="get-the-app">
      <p className="home__get-app-note">
        The app is in testing, so these are beta invites rather than App Store or Play Store
        listings. Premium features listed as coming soon are not available to testers yet.
      </p>
      <div className="home__store">
        <a
          className="home__store-btn home__store-btn--apple"
          href={TESTFLIGHT_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="home__store-btn-icon">
            <AppleGlyph />
          </span>
          <span className="home__store-btn-copy">
            <span className="home__store-btn-kicker">iPhone &amp; iPad</span>
            <span className="home__store-btn-name">Join via TestFlight</span>
          </span>
        </a>
        <button
          type="button"
          className={`home__store-btn home__store-btn--android${androidOpen ? ' home__store-btn--android-open' : ''}`}
          aria-expanded={androidOpen}
          aria-controls="android-access-form"
          onClick={toggleAndroid}
        >
          <span className="home__store-btn-icon">
            <AndroidGlyph />
          </span>
          <span className="home__store-btn-copy">
            <span className="home__store-btn-kicker">Android</span>
            <span className="home__store-btn-name">Request Play access</span>
          </span>
        </button>
      </div>

      {androidOpen ? (
        <form id="android-access-form" className="home__android" onSubmit={handleAndroidSubmit}>
          {submitted ? (
            <div className="home__android-done">
              <p className="home__android-status" role="status">
                Your email app should open with a message to {SUPPORT_EMAIL}. Send it, and we will
                add <strong>{playStoreEmail.trim()}</strong> to the closed test and reply with the
                install link. If nothing opened, email that Play Store address to{' '}
                <a href={androidRequestMailto(playStoreEmail.trim())}>{SUPPORT_EMAIL}</a>.
              </p>
              <button
                className="home__android-again"
                type="button"
                onClick={() => setSubmitted(false)}
              >
                Send another request
              </button>
            </div>
          ) : (
            <>
              <h2 className="home__android-title">Join the Android closed test</h2>
              <p className="home__android-lede">
                Google Play testing is invite-only for now. Enter the Google account you are
                signed into on the Play Store on your phone. We will add it to the test group and
                email you the install link.
              </p>
              <label className="home__android-label" htmlFor="play-store-email">
                Play Store email
              </label>
              <input
                id="play-store-email"
                className="home__android-input"
                type="email"
                name="playStoreEmail"
                autoComplete="email"
                inputMode="email"
                required
                autoFocus
                placeholder="you@gmail.com"
                value={playStoreEmail}
                onChange={(event) => setPlayStoreEmail(event.target.value)}
              />
              <p className="home__android-hint">
                This is the account in the Play Store app (often under Settings → Account), which
                may differ from the email you use in {APP_NAME}.
              </p>
              <button className="home__android-submit" type="submit">
                Email my request
              </button>
            </>
          )}
        </form>
      ) : null}
    </div>
  );
}

export function Home() {
  return (
    <div className="home">
      <section className="home__hero">
        <p className="home__eyebrow">Household meal planning</p>
        <h1 className="home__title">{APP_NAME}</h1>
        <p className="home__lede">
          Plan the week, keep a shared meal library, shop from a list that matches your plan, and
          cook together with the people you cook for — or try it first as a guest.
        </p>
        <GetTheApp />
      </section>

      <section className="home__problems" aria-labelledby="problems-heading">
        <div className="home__section-head">
          <h2 id="problems-heading" className="home__section-title">
            Sound familiar?
          </h2>
          <p className="home__section-lede">
            Dinner planning tends to fall apart in the same few places — and the cost is time,
            stress, and food that never gets eaten.
          </p>
        </div>
        <ul className="home__problem-grid">
          {problems.map((problem) => (
            <li key={problem.title} className="home__problem">
              <span className="home__problem-icon">
                <ProblemGlyph icon={problem.icon} />
              </span>
              <h3 className="home__problem-title">{problem.title}</h3>
              <p className="home__problem-body">{problem.body}</p>
            </li>
          ))}
        </ul>
        <div className="home__bridge">
          <p className="home__bridge-title">That’s the loop. Here’s the way out.</p>
          <p className="home__bridge-body">
            {APP_NAME} turns those daily questions into a plan you can shop and cook from — with
            everyone in the household on the same page.
          </p>
          <a className="home__cta-button" href="#get-the-app">
            Get out now
          </a>
        </div>
      </section>

      <section className="home__features" aria-labelledby="features-heading">
        <div className="home__section-head">
          <h2 id="features-heading" className="home__section-title">
            How it helps
          </h2>
          <p className="home__section-lede">
            What beta testers can use today: plan the week, keep a meal library, shop from a
            matching list, and share recipes with the people you cook with.
          </p>
        </div>
        <ul className="home__feature-grid">
          {features.map((feature) => (
            <li key={feature.title} className="home__feature">
              <span className="home__feature-icon">
                <FeatureGlyph icon={feature.icon} />
              </span>
              <h3 className="home__feature-title">{feature.title}</h3>
              <p className="home__feature-body">{feature.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home__coming-soon" aria-labelledby="coming-soon-heading">
        <div className="home__section-head">
          <h2 id="coming-soon-heading" className="home__section-title">
            Coming soon
          </h2>
          <p className="home__section-lede">
            These Premium features are built into the app roadmap but are not available for
            testers yet.
          </p>
        </div>
        <ul className="home__feature-grid">
          {comingSoonFeatures.map((feature) => (
            <li key={feature.title} className="home__feature home__feature--soon">
              <div className="home__feature-top">
                <span className="home__feature-icon">
                  <FeatureGlyph icon={feature.icon} />
                </span>
                <span className="home__soon-badge">Coming soon</span>
              </div>
              <h3 className="home__feature-title">{feature.title}</h3>
              <p className="home__feature-body">{feature.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home__audience" aria-labelledby="audience-heading">
        <div className="home__section-head">
          <h2 id="audience-heading" className="home__section-title">
            Who it’s for
          </h2>
          <p className="home__section-lede">
            Built for anyone who is done guessing at dinner — whether you cook for a household, eat
            with a plan, or just need the week decided before the day gets away from you.
          </p>
        </div>
        <ul className="home__audience-grid">
          {audiences.map((audience) => (
            <li key={audience.title} className="home__audience-card">
              <span className="home__audience-icon">
                <AudienceGlyph icon={audience.icon} />
              </span>
              <h3 className="home__audience-title">{audience.title}</h3>
              <p className="home__audience-body">{audience.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home__week" aria-labelledby="week-heading">
        <div className="home__section-head">
          <h2 id="week-heading" className="home__section-title">
            How a week works
          </h2>
          <p className="home__section-lede">
            Planning, shopping, and cooking stay on one loop, so the list matches the plan and
            everyone stays on the same page.
          </p>
        </div>
        <ol className="home__steps">
          {weekSteps.map((item) => (
            <li key={item.step} className="home__step">
              <span className="home__step-num" aria-hidden="true">
                {item.step}
              </span>
              <h3 className="home__step-title">{item.title}</h3>
              <p className="home__step-body">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="home__cta" aria-labelledby="cta-heading">
        <h2 id="cta-heading" className="home__cta-title">
          Try the beta
        </h2>
        <p className="home__cta-body">
          {APP_NAME} is in testing on iPhone, iPad, and Android. Join through TestFlight, or request
          Play Store access with the Google account on your phone.
        </p>
        <a className="home__cta-button" href="#get-the-app">
          Get the app
        </a>
      </section>

      <section className="home__legal" aria-labelledby="legal-heading">
        <div className="home__section-head">
          <h2 id="legal-heading" className="home__section-title">
            Legal & support
          </h2>
          <p className="home__section-lede">
            Privacy, help, and the rules of use for {APP_NAME}.
          </p>
        </div>
        <div className="home__cards">
          {legalCards.map((card) => (
            <Link key={card.to} to={card.to} className="home__card">
              <h3 className="home__card-title">{card.title}</h3>
              <p className="home__card-body">{card.body}</p>
              <span className="home__card-cta">Read more</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
