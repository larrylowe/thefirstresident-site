/**
 * Advertising opt-out signals the site honours before any Meta Pixel call.
 *
 *  - The site's own "Reject" choice in the privacy notice
 *    (localStorage "cookie-consent" = "rejected").
 *  - Global Privacy Control (navigator.globalPrivacyControl), the browser
 *    signal several US state laws treat as an opt-out of sale/sharing and
 *    targeted advertising.
 *
 * The inline Pixel loader in src/app/layout.tsx applies the same two checks
 * before it loads the Pixel; keep them in step.
 */
export function adTrackingOptedOut(): boolean {
  if (typeof window === "undefined") return true;
  try {
    if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) {
      return true;
    }
  } catch {
    // ignore
  }
  try {
    if (window.localStorage.getItem("cookie-consent") === "rejected") return true;
  } catch {
    // Storage blocked: no stored choice to honour.
  }
  return false;
}
