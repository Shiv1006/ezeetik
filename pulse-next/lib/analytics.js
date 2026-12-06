export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";

export function isAnalyticsAllowed() {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return false;
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return false;
  try {
    const pref = localStorage.getItem("ezeetik_analytics_consent");
    if (pref === "denied") return false;
  } catch {}
  return true;
}

export function trackEvent(eventName, params = {}) {
  if (!isAnalyticsAllowed()) return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
