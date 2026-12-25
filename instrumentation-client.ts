import posthog from "posthog-js";

// This is a public ingestion key. The site has no accounts or private content.
posthog.init("phc_BfDGZybUFd63jP93BjrVg3UEXm849vQiBEiTMDuwGnbs", {
  api_host: "https://us.i.posthog.com",
  capture_pageview: true,
  // Keep source details on the pageview itself, so each visit can be grouped
  // by the list or campaign that sent it. Never send referrer query strings.
  before_send: (event) => {
    if (!event || event.event !== "$pageview") return event;

    if (document.referrer) {
      try {
        const referrer = new URL(document.referrer);
        if (referrer.protocol === "http:" || referrer.protocol === "https:") {
          event.properties.referrer = referrer.origin;
          event.properties.referrer_domain = referrer.hostname;
        }
      } catch {
        // A malformed or non-web referrer should not block the pageview.
      }
    }

    const params = new URL(window.location.href).searchParams;
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
      const value = params.get(key);
      if (value) event.properties[key] = value.slice(0, 200);
    }
    return event;
  },
  autocapture: false,
  disable_session_recording: true,
  // Keep replay off until the approved privacy notice is live on the site.
  capture_exceptions: true,
  person_profiles: "never",
});

// The SDK's rage-click option depends on broad autocapture. Keep autocapture off
// and send only a repeated-click signal, without button text or input values.
let lastTarget: Element | null = null;
let lastClickAt = 0;
let clickCount = 0;
window.addEventListener("click", (event) => {
  const target = event.target instanceof Element ? event.target.closest("button, a, [role='button']") : null;
  if (!target) return;
  const now = Date.now();
  clickCount = target === lastTarget && now - lastClickAt < 700 ? clickCount + 1 : 1;
  lastTarget = target;
  lastClickAt = now;
  if (clickCount === 3) {
    posthog.capture("rage_click_detected", {
      target_type: target.tagName.toLowerCase(),
      page: window.location.pathname,
    });
    clickCount = 0;
  }
}, true);
