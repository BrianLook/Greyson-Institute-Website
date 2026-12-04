const ANALYTICS_CONSENT_KEY = "greyson-analytics-consent";
const GA_DISABLE_KEY = "ga-disable-G-PSR0D5H2CR";

export function analyticsSender() {
  if (typeof window === "undefined") return;

  try {
    if (
      window.localStorage.getItem(ANALYTICS_CONSENT_KEY) !==
      "accepted"
    ) {
      return;
    }
  } catch {
    // If consent cannot be read, do not track.
    return;
  }

  const windowWithAnalytics = window as Window & {
    gtag?: (...args: unknown[]) => void;
    [GA_DISABLE_KEY]?: boolean;
  };

  if (windowWithAnalytics[GA_DISABLE_KEY]) return;

  if (typeof windowWithAnalytics.gtag !== "function") return;

  return windowWithAnalytics.gtag;
}
