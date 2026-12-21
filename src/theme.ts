/** Brand palette shared with the WeDine mobile app (`meal-planner/src/constants/theme.ts`). */
export const Brand = {
  sulu: '#9FE870',
  deepFir: '#163300',
} as const;

/** Light theme tokens — mirrors `Themes.light` in the app. */
export const Colors = {
  text: Brand.deepFir,
  /** Warm cream canvas. */
  background: '#FAF7F0',
  /** Cards and elevated surfaces. */
  backgroundElement: '#FFFFFF',
  backgroundSelected: '#F4FBE8',
  textSecondary: '#6E6A63',
  primary: Brand.sulu,
  tint: Brand.deepFir,
  /** Text on Sulu / primary fills. */
  tintText: Brand.deepFir,
  border: Brand.sulu,
  danger: '#E5484D',
  tabBar: Brand.deepFir,
  tabBarInactive: '#9BB892',
  /** Soft copy on Deep fir invert surfaces (matches app dark text / premium card). */
  onDeepFir: '#EAF6DE',
  onDeepFirMuted: '#B0C4A2',
} as const;

/** Spacing scale — mirrors app `Spacing` (4px base). */
export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const SUPPORT_EMAIL = 'support.wedine@wemakeapps.be';
export const APP_NAME = 'WeDine';
export const LAST_UPDATED = 'December 21, 2026';
export const TESTFLIGHT_URL = 'https://testflight.apple.com/join/fDd2Ckyz';
