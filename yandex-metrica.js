const goals = new Set(["wy_inquiry_submit_success", "wy_whatsapp_click", "wy_telegram_click", "wy_email_click"]);

function connect(counterId) {
  const consent = window.wyAdsConsent;
  const pending = [];
  let tag;
  let loaded = false;
  let initialized = false;

  function invoke(method, ...args) {
    try {
      window.ym(counterId, method, ...args);
      return true;
    } catch {
      // An unavailable vendor must not interrupt a GTM push or a confirmed inquiry.
      return false;
    }
  }

  function reachGoal(name) {
    if (!goals.has(name) || !consent?.getState().allowed) return false;
    if (initialized) return invoke("reachGoal", name);
    if (!tag || loaded) return false;
    pending.push(name);
    return true;
  }

  function applyConsent() {
    if (!consent?.getState().allowed) {
      pending.length = 0;
      if (initialized) {
        initialized = false;
        invoke("destruct");
      }
      return;
    }
    if (initialized) return;
    if (loaded) {
      initialized = invoke("init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, ecommerce: "dataLayer" });
      const waiting = pending.splice(0);
      if (initialized) waiting.forEach(reachGoal);
    } else if (!tag) {
      window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
      window.ym.l = window.ym.l || Date.now();
      tag = document.createElement("script");
      tag.async = true;
      tag.src = "https://mc.yandex.ru/metrika/tag.js";
      // Recheck the current choice if consent changed while the library was in flight.
      tag.onload = () => { loaded = true; applyConsent(); };
      tag.onerror = () => { pending.length = 0; tag.remove(); tag = null; };
      document.head.append(tag);
    }
  }

  const layer = window.dataLayer = window.dataLayer || [];
  // A user may click before this deferred module executes. Only take events
  // from the current consent window, whose start is marked by ads-consent.js.
  const start = layer.map(entry => entry?.event).lastIndexOf("wy_ads_measurement_ready");
  const early = start < 0 ? [] : layer.slice(start + 1);
  const push = layer.push;
  layer.push = function (...entries) {
    const result = push.apply(this, entries);
    for (const entry of entries) reachGoal(entry?.event);
    return result;
  };
  consent?.onChange(applyConsent);
  applyConsent();
  for (const entry of early) reachGoal(entry?.event);
  return Object.freeze({ configured: true, get initialized() { return initialized; }, counterId, reachGoal });
}

if (!window.wyYandexMetrica) {
  const id = window.wyGetSiteConfig?.().yandexMetricaId;
  window.wyYandexMetrica = id ? connect(id) : Object.freeze({
    configured: false, initialized: false, counterId: null, reachGoal: () => false,
  });
}
