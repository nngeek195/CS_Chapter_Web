/**
 * Christmas Season Theme Configuration
 * ------------------------------------
 * Set `CHRISTMAS_THEME_ENABLED` to `false` to immediately disable all
 * Christmas decorations across the entire site without deleting any files.
 * See `CHRISTMAS_REVERSAL_GUIDE.md` in the project root for full removal steps.
 */
export const CHRISTMAS_THEME_ENABLED = true;

/**
 * Routes where seasonal overlays/decorations should stay hidden
 * (admin dashboards, member portal, login screens).
 */
const EXCLUDED_PREFIXES = ['/admin', '/member', '/login'];

export function isChristmasExcludedRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  return EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export const XMAS_EVENTS = {
  SANTA_FLYBY: 'xmas:santa-flyby',
  SNOW_BURST: 'xmas:snow-burst',
} as const;

export function triggerSantaFlyby(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(XMAS_EVENTS.SANTA_FLYBY));
  }
}

export function triggerSnowBurst(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(XMAS_EVENTS.SNOW_BURST));
  }
}
