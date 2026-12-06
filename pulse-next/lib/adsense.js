export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-1151707142950550";

/**
 * Excluded path prefixes: application workflows, auth gates, UGC/thin screens,
 * legal/utility pages, and error states must NEVER serve Google AdSense ads.
 */
export const ADSENSE_EXCLUDED_PREFIXES = [
  "/create",
  "/dashboard",
  "/builder",
  "/results",
  "/s",
  "/peek",
  "/profile",
  "/discover",
  "/login",
  "/register",
  "/reset-password",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/disclaimer",
  "/community-guidelines",
  "/404",
  "/api",
];

/**
 * Explicitly approved public publisher-content prefixes.
 * A route must BOTH avoid all excluded prefixes AND match an eligible prefix.
 */
export const ADSENSE_ELIGIBLE_EXACT = new Set(["/", "/about"]);

export const ADSENSE_ELIGIBLE_PREFIXES = [
  "/features",
  "/survey-templates",
  "/blog",
];

export function normalizeRoutePath(pathname) {
  if (!pathname) return "/";
  const clean = String(pathname).split("?")[0].split("#")[0];
  if (clean.length > 1 && clean.endsWith("/")) return clean.slice(0, -1);
  return clean || "/";
}

/**
 * Determine whether a pathname is eligible to load Google AdSense scripts and units.
 * Defaults to false (fail-closed) for unknown or unverified routes.
 */
export function isAdEligibleRoute(pathname) {
  const path = normalizeRoutePath(pathname);

  for (const prefix of ADSENSE_EXCLUDED_PREFIXES) {
    if (path === prefix || path.startsWith(prefix + "/")) {
      return false;
    }
  }

  if (ADSENSE_ELIGIBLE_EXACT.has(path)) {
    return true;
  }

  for (const prefix of ADSENSE_ELIGIBLE_PREFIXES) {
    if (path === prefix || path.startsWith(prefix + "/")) {
      return true;
    }
  }

  return false;
}
