// Detects headless browsers and crawlers that execute JavaScript, so they don't pollute analytics.
// Catches the lazy ones (WebDriver flag, "HeadlessChrome" and similar user-agents); a bot that
// disguises itself as a normal browser still gets through.
export const AUTOMATION_UA_SOURCE =
  "HeadlessChrome|PhantomJS|Puppeteer|Playwright|Lighthouse|PageSpeed|bot\\b|crawler|spider|slurp";

export function isAutomated(): boolean {
  if (typeof navigator === "undefined") return false;
  if ((navigator as Navigator & { webdriver?: boolean }).webdriver) return true;
  return new RegExp(AUTOMATION_UA_SOURCE, "i").test(navigator.userAgent || "");
}
