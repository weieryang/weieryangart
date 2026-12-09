(function () {
  "use strict";
  if (window.wyAdsConsent) return;
  var storageKey = "weieryang-ads-measurement-consent-v1";
  var lifetime = 180 * 24 * 60 * 60 * 1000;
  var EEA_REGIONS = [
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT",
    "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH"
  ];
  // IANA zone.tab entries for the country codes above, plus their historical names.
  var eeaTimeZones = new Set([
    "Africa/Ceuta", "Asia/Famagusta", "Asia/Nicosia", "Atlantic/Azores", "Atlantic/Canary",
    "Atlantic/Madeira", "Atlantic/Reykjavik", "Europe/Amsterdam", "Europe/Athens", "Europe/Belfast",
    "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest",
    "Europe/Busingen", "Europe/Copenhagen", "Europe/Dublin", "Europe/Helsinki", "Europe/Lisbon",
    "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta",
    "Europe/Nicosia", "Europe/Oslo", "Europe/Paris", "Europe/Prague", "Europe/Riga", "Europe/Rome",
    "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Vaduz", "Europe/Vienna",
    "Europe/Vilnius", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zurich", "CET", "EET", "Eire",
    "GB", "GB-Eire", "Iceland", "MET", "Poland", "Portugal", "WET"
  ]);
  var region = "other";
  try {
    if (eeaTimeZones.has(Intl.DateTimeFormat().resolvedOptions().timeZone)) region = "eea";
  } catch (_) { /* The global default also works without Intl. */ }
  var choice = null;
  var saved = false;
  var measurementReady = false;
  var redacted = false;
  var panel;
  var settings;
  var open = false;
  var listeners = [];
  var copy = {
    ru: { title: "Вы можете управлять рекламной аналитикой", body: "С вашего разрешения Google Ads учитывает посещения и подтверждённые заявки, а также использует аудитории для ремаркетинга. Вы можете отключить эти функции в любой момент.", allow: "Разрешить измерение", reject: "Отключить измерение", later: "Решить позже", settings: "Настройки аналитики", settingsOff: "измерение выключено", settingsOn: "измерение включено", privacy: "Политика конфиденциальности", on: "Рекламная аналитика включена.", off: "Рекламная аналитика выключена.", unsaved: "Не удалось сохранить выбор. Он действует на этой странице. На следующей странице выбор может потребоваться снова." },
    en: { title: "Advertising measurement is optional", body: "Allow Google Ads to measure visits and confirmed inquiries and use advertising audiences for remarketing. You can turn these features off at any time.", allow: "Allow measurement", reject: "Keep Ads off", later: "Later", settings: "Ads privacy settings", settingsOff: "Measurement off", settingsOn: "Measurement on", privacy: "Privacy notice", on: "Ads measurement is allowed.", off: "Ads measurement is off.", unsaved: "This choice could not be saved. It applies to this page only; you may be asked again on your next page." },
    zh: { title: "广告效果测量由你选择", body: "允许 Google Ads 衡量网站访问和已确认的询盘，并使用广告受众开展再营销。你可以随时关闭这些功能。", allow: "允许效果测量", reject: "保持广告测量关闭", later: "稍后决定", settings: "广告隐私设置", settingsOff: "测量已关闭", settingsOn: "测量已开启", privacy: "隐私说明", on: "已允许广告效果测量。", off: "广告效果测量已关闭。", unsaved: "此选择无法保存，仅在当前页面生效。进入下一页时可能需要重新选择。" },
    ar: { title: "قياس الإعلانات اختياري", body: "اسمح لـ Google Ads بقياس الزيارات والاستفسارات المؤكدة واستخدام شرائح الجمهور لتجديد النشاط التسويقي. يمكنك إيقاف هذه الميزات في أي وقت.", allow: "السماح بالقياس", reject: "إبقاء القياس معطلاً", later: "لاحقاً", settings: "خصوصية الإعلانات", settingsOff: "القياس معطّل", settingsOn: "القياس مفعّل", privacy: "إشعار الخصوصية", on: "قياس الإعلانات مسموح.", off: "قياس الإعلانات معطل.", unsaved: "تعذر حفظ هذا الاختيار. يسري على هذه الصفحة فقط، وقد يُطلب منك الاختيار مجدداً في الصفحة التالية." },
    fr: { title: "La mesure publicitaire est facultative", body: "Autorisez Google Ads à mesurer les visites et les demandes confirmées et à utiliser des audiences publicitaires pour le remarketing. Vous pouvez désactiver ces fonctions à tout moment.", allow: "Autoriser la mesure", reject: "Garder la mesure désactivée", later: "Plus tard", settings: "Confidentialité publicitaire", settingsOff: "Mesure désactivée", settingsOn: "Mesure activée", privacy: "Notice de confidentialité", on: "La mesure publicitaire est autorisée.", off: "La mesure publicitaire est désactivée.", unsaved: "Ce choix n’a pas pu être enregistré. Il vaut uniquement pour cette page ; une nouvelle demande peut apparaître à la page suivante." },
    es: { title: "La medición publicitaria es opcional", body: "Permita que Google Ads mida las visitas y las consultas confirmadas y utilice audiencias publicitarias para el remarketing. Puede desactivar estas funciones en cualquier momento.", allow: "Permitir la medición", reject: "Mantener la medición desactivada", later: "Más tarde", settings: "Privacidad publicitaria", settingsOff: "Medición desactivada", settingsOn: "Medición activada", privacy: "Aviso de privacidad", on: "La medición publicitaria está permitida.", off: "La medición publicitaria está desactivada.", unsaved: "No se pudo guardar esta elección. Solo se aplica a esta página; puede que se le vuelva a preguntar en la siguiente." },
    de: { title: "Werbemessung ist freiwillig", body: "Erlauben Sie Google Ads, Besuche und bestätigte Anfragen zu messen und Zielgruppen für Remarketing zu nutzen. Sie können diese Funktionen jederzeit ausschalten.", allow: "Messung erlauben", reject: "Werbemessung ausgeschaltet lassen", later: "Später", settings: "Werbe-Datenschutzeinstellungen", settingsOff: "Messung aus", settingsOn: "Messung an", privacy: "Datenschutzhinweis", on: "Werbemessung ist erlaubt.", off: "Werbemessung ist ausgeschaltet.", unsaved: "Diese Auswahl konnte nicht gespeichert werden. Sie gilt nur für diese Seite; auf der nächsten Seite werden Sie möglicherweise erneut gefragt." }
  };
  var metricaNotice = {
    en: "This choice also controls Yandex Metrica visit and contact measurement.",
    zh: "此设置也控制 Yandex Metrica 对访问和联系行为的统计。",
    fr: "Ce choix s’applique aussi à la mesure des visites et des prises de contact par Yandex Metrica.",
    de: "Diese Auswahl gilt auch für die Messung von Besuchen und Kontaktaufnahmen durch Yandex Metrica.",
    es: "Esta elección también controla la medición de visitas y contactos con Yandex Metrica.",
    ar: "ينطبق هذا الخيار أيضًا على قياس الزيارات وطلبات التواصل باستخدام ياندكس متريكا.",
    ru: "Этот выбор также определяет, будет ли Яндекс Метрика учитывать посещения и обращения.",
  };
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  function googleState(allowed) {
    var status = allowed ? "granted" : "denied";
    return { ad_storage: status, ad_user_data: status, ad_personalization: status };
  }
  // This synchronous file precedes the GTM loader on every public page.
  window.gtag("consent", "default", Object.assign(googleState(false), { wait_for_update: 500, region: EEA_REGIONS }));
  window.gtag("consent", "default", Object.assign(googleState(true), { wait_for_update: 500 }));
  function readChoice() {
    try {
      var record = JSON.parse(window.localStorage.getItem(storageKey) || "null");
      var now = Date.now();
      if (record && record.v === 1 && (record.choice === "granted" || record.choice === "denied") &&
          Number.isFinite(record.savedAt) && Number.isFinite(record.expiresAt) &&
          record.savedAt <= now && record.expiresAt > now && record.expiresAt - record.savedAt === lifetime) {
        return record.choice === "granted";
      }
    } catch (_) { /* Use the regional default when a choice cannot be read. */ }
    return null;
  }
  choice = readChoice();
  saved = choice !== null;
  function isAllowed() { return choice === null ? region !== "eea" : choice; }
  function snapshot() { return { allowed: isAllowed(), choice: choice, saved: saved, region: region }; }
  function publish(updateConsent) {
    var allowed = isAllowed();
    var shouldRedact = !allowed;
    var notifyReady = allowed && !measurementReady;
    measurementReady = allowed;
    if (redacted !== shouldRedact) {
      redacted = shouldRedact;
      window.gtag("set", "ads_data_redaction", redacted);
    }
    if (updateConsent) window.gtag("consent", "update", googleState(allowed));
    if (!allowed) window.dataLayer.push({ wy_ads_measurement: false });
    else if (notifyReady) window.dataLayer.push({ event: "wy_ads_measurement_ready", wy_ads_measurement: true });
    listeners.slice().forEach(function (listener) {
      try { listener(snapshot()); } catch (_) { /* A subscriber cannot change the visitor's choice. */ }
    });
  }
  publish(saved);
  function language() {
    var lang = (document.documentElement.lang || "en").toLowerCase().split("-")[0];
    return Object.prototype.hasOwnProperty.call(copy, lang) ? lang : "en";
  }
  function labels() { return copy[language()]; }
  function setOpen(next, restoreFocus) {
    open = next === true;
    if (panel) panel.hidden = !open;
    if (settings) {
      settings.hidden = open;
      settings.setAttribute("aria-expanded", String(open));
      if (restoreFocus && !open) settings.focus();
    }
  }
  function render() {
    if (!panel || !settings) return;
    var text = labels();
    panel.lang = language();
    panel.dir = language() === "ar" ? "rtl" : "ltr";
    settings.lang = panel.lang;
    settings.dir = panel.dir;
    panel.querySelector("[data-wy-ads-title]").textContent = text.title;
    panel.querySelector("[data-wy-ads-body]").textContent = text.body +
      (window.wyGetSiteConfig?.().yandexMetricaId ? " " + metricaNotice[language()] : "");
    panel.querySelector("[data-wy-ads-allow]").textContent = text.allow;
    panel.querySelector("[data-wy-ads-reject]").textContent = text.reject;
    panel.querySelector("[data-wy-ads-later]").textContent = text.later;
    panel.querySelector("[data-wy-ads-privacy]").textContent = text.privacy;
    var status = panel.querySelector("[data-wy-ads-status]");
    status.textContent = choice === null ? "" : (choice ? text.on : text.off) + (!saved ? " " + text.unsaved : "");
    status.hidden = !status.textContent;
    settings.textContent = text.settings + " · " + (isAllowed() ? text.settingsOn : text.settingsOff);
  }
  function choose(allowed) {
    if (allowed !== true && allowed !== false) return snapshot();
    var changed = choice !== allowed;
    choice = allowed;
    saved = false;
    var time = Date.now();
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ v: 1, choice: allowed ? "granted" : "denied", savedAt: time, expiresAt: time + lifetime }));
      saved = true;
    } catch (_) { /* The genuine choice applies now, but is not represented as saved. */ }
    if (changed) publish(true);
    render();
    // Show an honest storage warning when persistence is unavailable.
    if (saved) setOpen(false, true);
    return snapshot();
  }
  function mount() {
    if (settings || !document.body) return;
    panel = document.createElement("aside");
    panel.id = "wy-ads-consent-panel";
    panel.className = "wy-ads-consent";
    panel.setAttribute("aria-labelledby", "wy-ads-consent-title");
    panel.innerHTML = '<h2 id="wy-ads-consent-title" data-wy-ads-title></h2><p data-wy-ads-body></p><p class="wy-ads-consent-status" data-wy-ads-status role="status" hidden></p><div class="wy-ads-consent-actions"><button type="button" data-wy-ads-allow></button><button type="button" data-wy-ads-reject></button><button type="button" class="wy-ads-consent-later" data-wy-ads-later></button></div><a href="/privacy/#advertising-measurement" data-wy-ads-privacy></a>';
    settings = document.createElement("button");
    settings.type = "button";
    settings.className = "wy-ads-settings";
    settings.setAttribute("aria-controls", panel.id);
    settings.setAttribute("aria-expanded", "false");
    settings.addEventListener("click", function () {
      setOpen(true);
      render();
      panel.querySelector("[data-wy-ads-allow]").focus({ preventScroll: true });
    });
    panel.querySelector("[data-wy-ads-allow]").addEventListener("click", function () { choose(true); });
    panel.querySelector("[data-wy-ads-reject]").addEventListener("click", function () { choose(false); });
    panel.querySelector("[data-wy-ads-later]").addEventListener("click", function () { setOpen(false, true); });
    document.body.appendChild(panel);
    document.body.appendChild(settings);
    render();
    setOpen(region === "eea" && choice === null);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && open) setOpen(false, true);
    });
    // A buyer can start a brief immediately without answering the optional notice.
    document.addEventListener("focusin", function (event) {
      if (open && event.target.closest && event.target.closest("form")) setOpen(false);
    });
    var contacts = document.querySelector("#wy-contact-rail > details");
    if (contacts) contacts.addEventListener("toggle", function () {
      if (open && contacts.open && window.matchMedia("(max-width: 860px), (max-height: 540px)").matches) setOpen(false);
    });
    window.addEventListener("storage", function (event) {
      if (event.key !== storageKey && event.key !== null) return;
      var next = readChoice();
      if (next === choice && saved === (next !== null)) return;
      choice = next;
      saved = next !== null;
      publish(true);
      render();
      setOpen(region === "eea" && choice === null);
    });
    if (typeof MutationObserver !== "undefined") new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
  }
  window.wyAdsConsent = Object.freeze({
    getState: snapshot,
    choose: choose,
    openSettings: function () { setOpen(true); render(); },
    onChange: function (listener) {
      if (typeof listener !== "function") return function () {};
      listeners.push(listener);
      return function () { listeners = listeners.filter(function (entry) { return entry !== listener; }); };
    }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
