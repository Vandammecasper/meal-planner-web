import { useEffect, useRef, useState, type FormEvent } from 'react';
import { APP_NAME, SUPPORT_EMAIL, TESTFLIGHT_URL } from '../theme';
import './Home.css';

const PROBLEM_SLIDE_MS = 10000;

type ProblemIcon = 'dinner' | 'time' | 'shop' | 'waste';
type AudienceIcon = 'families' | 'professionals' | 'overview';
type FeatureIcon =
  | 'plan'
  | 'meals'
  | 'import'
  | 'groceries'
  | 'scan'
  | 'share'
  | 'guest'
  | 'widgets'
  | 'theme'
  | 'ai'
  | 'auto'
  | 'grocery-widget'
  | 'families';

const problems: { icon: ProblemIcon; title: string; body: string }[] = [
  {
    icon: 'dinner',
    title: 'Tired of asking “what’s for dinner?”',
    body: 'The question comes around every evening, and you still have no answer until it is already late.',
  },
  {
    icon: 'time',
    title: 'Spending too much time deciding what to cook',
    body: 'You scroll recipes, second-guess options, and still default to whatever is fastest.',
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
    body: 'Map breakfast, lunch, and dinner once, swipe between weeks, and move meals when plans change. Empty slots can get a suggestion from your library.',
  },
  {
    icon: 'meals',
    title: 'Build a meal library',
    body: 'Save recipes with ingredients, instructions, cook time, servings, categories, and food types. Search and filter so the right meal is easy to find.',
  },
  {
    icon: 'groceries',
    title: 'A list from your plan',
    body: 'Ingredients from planned meals become one grocery list, scaled to how many you cook for. Check items off as you shop, and hide checked ones when you want a cleaner list.',
  },
  {
    icon: 'scan',
    title: 'Scan while you shop',
    body: 'Use the camera to scan product barcodes. The app looks up the product and matches it to your grocery list so you can check it off on the spot.',
  },
  {
    icon: 'share',
    title: 'Share meals via link',
    body: 'Send a recipe with a link. Recipients open it in the app and can add it to their own meal library without retyping ingredients.',
  },
  {
    icon: 'import',
    title: 'Import meals in bulk',
    body: 'Bring many recipes in at once from an Excel or CSV file, including a downloadable template, so your library fills up fast.',
  },
  {
    icon: 'families',
    title: 'Join multiple families',
    body: 'Belong to more than one household at once. Switch between families to plan, shop, and cook with each group separately.',
  },
  {
    icon: 'guest',
    title: 'Try as a guest',
    body: 'Explore planning, your meal library, and groceries without creating an account first. Sign up later when you want a lasting profile.',
  },
  {
    icon: 'widgets',
    title: 'Home screen widgets',
    body: 'On iPhone, iPad, and Android, add Today’s Plan or Plan Overview to see the day’s meals and a month calendar without opening the app.',
  },
  {
    icon: 'theme',
    title: 'Light and dark',
    body: 'Choose Light or Dark in Settings for the app itself — day or night, whichever feels right while you cook.',
  },
];

const premiumFeatures: { icon: FeatureIcon; title: string; body: string }[] = [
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
    title: 'Widget customisation',
    body: 'Set home-screen widgets to Dark or Automatic appearance, so they match night cooking or follow the day.',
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
    title: 'Plan once',
    body: 'Put breakfast, lunch, and dinner on the calendar for the week. Use a suggestion for an empty slot, or add a one-off like takeout.',
  },
  {
    step: '2',
    title: 'Shop the list',
    body: 'Ingredients from the plan become a grocery list. Scan products in the aisle, check them off, and hide checked items as you go.',
  },
  {
    step: '3',
    title: 'Enjoy all week',
    body: 'Open the day, cook what you planned, and glance at today’s meals on a home-screen widget — without deciding from scratch every night.',
  },
] as const;

const audiences: { icon: AudienceIcon; title: string; body: string }[] = [
  {
    icon: 'families',
    title: 'Young families',
    body: 'Keep the week’s meals decided so evenings stay calmer — less debating, more cooking.',
  },
  {
    icon: 'professionals',
    title: 'Busy working people',
    body: 'Plan once around a full schedule, shop from a matching list, and skip the nightly scramble.',
  },
  {
    icon: 'overview',
    title: 'Anyone who likes an overview',
    body: 'See the week at a glance, keep a meal library you can reuse, and always know what comes next.',
  },
];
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
    case 'professionals':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="8" width="16" height="11.5" rx="2" />
          <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M4 13h16" />
        </svg>
      );
    case 'overview':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15" rx="3" />
          <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
        </svg>
      );
  }
}

function ProblemsSlider() {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const goTo = (nextIndex: number) => {
    const total = problems.length;
    setIndex(((nextIndex % total) + total) % total);
  };

  const goPrev = () => goTo(index - 1);
  const goNext = () => goTo(index + 1);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % problems.length);
    }, PROBLEM_SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [inView, index]);

  const problem = problems[index];

  return (
    <div
      ref={rootRef}
      className="home__problem-slider"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goPrev();
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          goNext();
        }
      }}
    >
      <div className="home__problem-frame">
        <p className="home__problem-prompt">Are you…</p>
        <div className="home__problem-tabs" role="tablist" aria-label="Pain points">
          {problems.map((item, itemIndex) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              className={`home__problem-tab${itemIndex === index ? ' home__problem-tab--active' : ''}`}
              aria-selected={itemIndex === index}
              aria-label={item.title}
              onClick={() => goTo(itemIndex)}
            >
              <ProblemGlyph icon={item.icon} />
            </button>
          ))}
        </div>
        <div className="home__problem-viewport" aria-live="polite" aria-atomic="true">
          {problems.map((item, itemIndex) => (
            <article
              key={item.title}
              className={`home__problem${itemIndex === index ? ' home__problem--active' : ''}`}
              aria-hidden={itemIndex !== index}
            >
              <p className="home__problem-title">{item.title}</p>
              <p className="home__problem-body">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
      <p className="home__problem-sr-only">
        Showing {index + 1} of {problems.length}: {problem.title}
      </p>
    </div>
  );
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
    case 'families':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="8" cy="7.5" r="2.2" />
          <circle cx="16" cy="7.5" r="2.2" />
          <path d="M3.5 18.5c.6-3 2.4-4.6 4.5-4.6s3.9 1.6 4.5 4.6M11.5 18.5c.6-3 2.4-4.6 4.5-4.6s3.9 1.6 4.5 4.6" />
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
        listings.
      </p>
      <div className="home__store">
        <a
          id="store-ios"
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
          id="store-android"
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
              <button id="android-email" className="home__android-submit" type="submit">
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
        <div className="home__hero-copy">
          <h1 className="home__title">{APP_NAME}</h1>
          <p className="home__tagline">Plan once. Enjoy all week.</p>
          <p className="home__lede">
            The app for planning your meals — so you always know what to cook next.
          </p>
        </div>
        <GetTheApp />
      </section>

      <section className="home__problems" aria-label="Common meal planning frustrations">
        <ProblemsSlider />
      </section>

      <section className="home__solution" aria-labelledby="solution-heading">
        <div className="home__solution-head">
          <h2 id="solution-heading" className="home__section-title">
            We made a Solution
          </h2>
          <p className="home__bridge-body">
            {APP_NAME} turns those daily decisions into one plan you can shop and cook from.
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

      <section className="home__premium" aria-labelledby="premium-heading">
        <div className="home__section-head">
          <h2 id="premium-heading" className="home__section-title">
            Premium
          </h2>
          <p className="home__section-lede">
            Extra tools for importing meals faster, matching the day with Automatic theme, and
            checking groceries from the home screen.
          </p>
        </div>
        <ul className="home__feature-grid">
          {premiumFeatures.map((feature) => (
            <li key={feature.title} className="home__feature home__feature--premium">
              <div className="home__feature-top">
                <span className="home__feature-icon">
                  <FeatureGlyph icon={feature.icon} />
                </span>
                <span className="home__premium-badge">Premium</span>
              </div>
              <h3 className="home__feature-title">{feature.title}</h3>
              <p className="home__feature-body">{feature.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home__week" aria-labelledby="week-heading">
        <div className="home__section-head">
          <h2 id="week-heading" className="home__section-title">
            How it works
          </h2>
          <p className="home__section-lede">
            Plan once, shop from the list, then enjoy the week without the nightly scramble.
          </p>
        </div>
        <ol className="home__steps">
          {weekSteps.map((item) => (
            <li key={item.step} className="home__step">
              <div className="home__step-heading">
                <span className="home__step-num" aria-hidden="true">
                  {item.step}
                </span>
                <h3 className="home__step-title">{item.title}</h3>
              </div>
              <p className="home__step-body">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="home__audience" aria-labelledby="audience-heading">
        <div className="home__section-head">
          <h2 id="audience-heading" className="home__section-title">
            Helpful for
          </h2>
          <p className="home__section-lede">
            Whether you cook for a young family, a packed workweek, or just love a clear overview.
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

      <section className="home__cta" aria-labelledby="cta-heading">
        <h2 id="cta-heading" className="home__cta-title">
          Try the beta
        </h2>
        <p className="home__cta-body">
          {APP_NAME} is in testing on iPhone, iPad, and Android. Join through TestFlight, or request
          Play Store access with the Google account on your phone.
        </p>
        <a id="get-app" className="home__cta-button" href="#get-the-app">
          Get the app
        </a>
      </section>
    </div>
  );
}
