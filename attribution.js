// Existing campaign and creative registries remain available to reporting consumers.
export const attributionSources = Object.freeze([
  "whatsapp", "email-sig", "cold-email", "catalog-pdf", "alibaba",
  "tradeshow", "parcel-insert", "linkedin", "youtube", "reddit",
  "google", "bing", "facebook", "instagram", "meta",
]);
export const attributionCampaignRegistry = Object.freeze([
  Object.freeze({ code: "always-on", registeredAds: false }),
  Object.freeze({ code: "2026q4-us-hospitality", registeredAds: true }),
  Object.freeze({ code: "us-hotel", registeredAds: true }),
]);
export const attributionCampaigns = Object.freeze(attributionCampaignRegistry.map(campaign => campaign.code));
export const attributionSessionKey = "weieryang-attribution-v2";
export const attributionSnapshotKey = "weieryang-attribution-v3";

// These are local advertising/creative codes, not invented Meta account IDs.
// Register real campaign/ad mappings before distributing links for a new test.
export const attributionAds = Object.freeze([
  { code: "mirror-lobby", variants: ["mirror-lobby", "mirror-lobby-a", "mirror-lobby-b"] },
  { code: "vertical-atrium", variants: ["vertical-atrium", "vertical-atrium-a", "vertical-atrium-b"] },
  { code: "tree-canopy", variants: ["tree-canopy", "tree-canopy-a", "tree-canopy-b"] },
  { code: "bird-landmark", variants: ["bird-landmark", "bird-landmark-a", "bird-landmark-b"] },
].map(ad => Object.freeze({ code: ad.code, variants: Object.freeze(ad.variants) })));
const paidSources = new Set(["google", "bing", "facebook", "instagram", "meta", "linkedin", "youtube", "reddit"]);
const paidMedia = new Set(["cpc", "paid-social", "paid_social"]);

// Public analytics runs this dependency-free module independently of React.
export const analyticsProductSlugs = Object.freeze([
  "mirror-lobby-sculpture", "vertical-atrium-sculpture", "tree-canopy-sculpture", "bird-landmark-sculpture",
]);
const interestRoutes = new Set([
  "1", "2", "3", "4", "garden-sculpture", "public-art", "resort-sculpture",
  "retail-restaurant-sculpture", "themed-art-installations", "landscape-public-art",
  "water-feature-sculpture", "bronze-sculpture", "stainless-steel-sculpture",
  "stone-sculpture", "custom-sculpture", "projects", "process", "materials", "faq",
  "cost-guide", "hotel-lobby-engineering-case", "us-hotel-procurement", "ru-interior-sculpture",
  ...analyticsProductSlugs,
]);

export function analyticsProductSlug(pathname) {
  if (typeof pathname !== "string") return "";
  const match = /^\/sculptures\/([a-z0-9-]+)(?:\/index\.html|\/)?$/.exec(pathname);
  return match && analyticsProductSlugs.includes(match[1]) ? match[1] : "";
}

export function safePagePath(value) {
  if (typeof value !== "string" || value.length > 300 || !/^\/(?!\/)[a-z0-9/_-]*(?:index\.html)?$/i.test(value)) return "";
  return value;
}

export function isCommissionPath(value) {
  return /^\/commission(?:\/index\.html|\/)?$/.test(value);
}

export function safeInterestRoute(value) {
  return typeof value === "string" && interestRoutes.has(value) ? value : "";
}

const attributionLifetime = 90 * 24 * 60 * 60 * 1000;
export const attributionStorageKey = "weieryang-attribution-v4";
const queryNames = {
  gclid: "gclid", gbraid: "gbraid", wbraid: "wbraid", fbclid: "fbclid",
  utm_source: "utmSource", utm_medium: "utmMedium", utm_campaign: "utmCampaign",
  utm_term: "utmTerm", utm_content: "utmContent", utm_id: "utmId",
};
const formFieldNames = [
  "gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign",
  "utm_term", "utm_content", "landing_page", "referrer",
];
export const inquiryAttributionFieldNames = Object.freeze([
  "landingPath", "referrerHost", "utmSource", "utmMedium", "utmCampaign", "utmId", "utmContent", "utmTerm", "fbclid",
  "firstLandingPath", "firstReferrerHost", "firstUtmSource", "firstUtmMedium", "firstUtmCampaign",
  ...formFieldNames, "utm_id",
]);

function cleanText(value, limit) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f-\u009f]/g, "").trim()
    .slice(0, limit).replace(/[\uD800-\uDFFF]/gu, "") : "";
}

function httpUrl(value) {
  try {
    const url = new URL(value);
    return /^https?:$/.test(url.protocol) ? url : null;
  } catch { return null; }
}

export function sanitizeAttribution(value, fallbackPath = "") {
  const input = value || {};
  const landing = httpUrl(input.landing_page);
  const previous = httpUrl(input.referrer);
  const external = previous && previous.origin !== landing?.origin ? previous : null;
  const path = cleanText(input.landingPath || landing?.pathname || fallbackPath, 500);
  const host = cleanText(input.referrerHost, 253).toLowerCase();
  const fields = {
    landing_page: cleanText(landing?.href, 500),
    referrer: cleanText(external?.href, 500),
    landingPath: /^\/(?!\/)/.test(path) ? path : "",
    referrerHost: external?.hostname || (!previous && /^[a-z0-9.:[\]-]+$/i.test(host) ? host : ""),
  };
  for (const [name, legacyName] of Object.entries(queryNames)) {
    fields[name] = fields[legacyName] = cleanText(input[name] ?? input[legacyName], name.startsWith("utm_") ? 256 : 500);
  }
  return fields;
}

export function captureAttribution(href, referrer = "") {
  const url = httpUrl(href);
  if (!url) return sanitizeAttribution({});
  return sanitizeAttribution({
    landing_page: url.href, landingPath: url.pathname, referrer,
    ...Object.fromEntries(Object.keys(queryNames).map(name => [name, url.searchParams.get(name)])),
  });
}

function browserStorage(name) {
  try { return globalThis.window?.[name]; } catch { return null; }
}

function readStored(store, key) {
  try { return JSON.parse(store?.getItem(key) || "null"); } catch { return null; }
}

// The tab's entry is independent of the 90-day campaign shared across tabs.
const tabEntryKey = "weieryang-inquiry-entry-v1";
const channels = new Set(["paid_search", "paid_social", "organic_search", "ai_referral", "social", "referral", "campaign", "direct"]);
function entryChannel(entry) {
  const source = (entry.utmSource || entry.referrerHost).toLowerCase();
  const medium = entry.utmMedium.toLowerCase().replace(/[- ]/g, "_");
  const social = /(^|\.)(facebook|instagram|meta|linkedin|reddit|youtube|twitter|tiktok|pinterest|vk|x)(\.|$)|^t\.co$/.test(source);
  if (entry.gclid || entry.gbraid || entry.wbraid) return "paid_search";
  if (entry.fbclid || medium === "paid_social") return "paid_social";
  if (["cpc", "ppc", "paid", "paid_search"].includes(medium)) return social ? "paid_social" : "paid_search";
  if (/(^|\.)(chatgpt|openai|perplexity|claude|gemini|copilot|deepseek)(\.|$)/.test(source)) return "ai_referral";
  if (social || medium === "social") return "social";
  if (medium === "organic" || /(^|\.)(google|bing|yahoo|duckduckgo|yandex|baidu)(\.|$)/.test(source)) return "organic_search";
  if (entry.utmSource || medium || entry.utmCampaign || entry.utmId || entry.utmContent || entry.utmTerm) return "campaign";
  return entry.referrerHost ? "referral" : "direct";
}

function readTabEntry() {
  const store = browserStorage("sessionStorage");
  const saved = readStored(store, tabEntryKey);
  if (safePagePath(saved?.path) && channels.has(saved.channel)) {
    return { path: saved.path, host: sanitizeAttribution({ referrerHost: saved.host }).referrerHost, channel: saved.channel };
  }
  const entry = captureAttribution(globalThis.window?.location?.href, globalThis.document?.referrer);
  const tab = { path: safePagePath(entry.landingPath), host: entry.referrerHost, channel: entryChannel(entry) };
  try { store?.setItem(tabEntryKey, JSON.stringify(tab)); } catch { /* Keep the in-memory entry. */ }
  return tab;
}

const tabEntry = readTabEntry();

function persist(store, serialized, migrated) {
  try {
    if (store && store.getItem(attributionStorageKey) !== serialized) store.setItem(attributionStorageKey, serialized);
    if (migrated) {
      store?.removeItem(attributionSnapshotKey);
      store?.removeItem(attributionSessionKey);
    }
  } catch { /* Each storage can fail independently. */ }
}

function validRecord(record, now) {
  return record?.version === 4 && record.firstTouch && Number.isFinite(record.savedAt) &&
    record.savedAt <= now && record.expiresAt === record.savedAt + attributionLifetime && record.expiresAt > now;
}

function mergeCampaign(base, incoming) {
  const merged = { ...base };
  for (const [name, legacyName] of Object.entries(queryNames)) {
    if (incoming[name]) merged[name] = merged[legacyName] = incoming[name];
  }
  return merged;
}

function migrateSession(store, entry) {
  const journey = readStored(store, attributionSnapshotKey);
  const legacy = journey?.firstTouch || readStored(store, attributionSessionKey);
  if (!legacy?.landingPath) return null;
  const firstTouch = sanitizeAttribution(legacy);
  const entryUrl = httpUrl(entry.landing_page);
  if (firstTouch.landingPath && entryUrl) {
    firstTouch.landing_page = firstTouch.landingPath === entry.landingPath ? entry.landing_page :
      cleanText(httpUrl(entryUrl.origin + firstTouch.landingPath)?.href, 500);
  }
  return { ...mergeCampaign(firstTouch, sanitizeAttribution(journey?.latestPaid)), firstTouch };
}

// Apply a document's query once. An older open tab must not replay its click ID
// when it reads a newer campaign from another tab to submit a form.
let documentCampaignUrl;
let memoryRecord;
export function readAttribution(
  href = globalThis.window?.location.href, referrer = globalThis.document?.referrer || "",
  session = browserStorage("sessionStorage"), local = browserStorage("localStorage"),
) {
  const now = Date.now();
  const currentPage = Boolean(href && href === globalThis.window?.location.href);
  const localRecord = readStored(local, attributionStorageKey);
  const sessionRecord = readStored(session, attributionStorageKey);
  const saved = [localRecord, sessionRecord, currentPage && memoryRecord]
    .filter(record => validRecord(record, now)).sort((a, b) => b.savedAt - a.savedAt)[0];
  const entry = captureAttribution(href, referrer);
  // Legacy records have no clock. Import them once, never over an expired v4 record.
  const migrated = !saved && !localRecord && !sessionRecord && migrateSession(session, entry);
  const prior = saved || migrated;
  const firstTouch = prior ? sanitizeAttribution(prior.firstTouch) : entry;
  const previous = prior ? sanitizeAttribution(prior) : entry;
  // A same-page form anchor keeps the same campaign, even after another tab updated it.
  const campaignUrl = currentPage ? href.split("#", 1)[0] : href;
  const freshQuery = (!currentPage || campaignUrl !== documentCampaignUrl || !saved) &&
    Object.keys(queryNames).some(name => entry[name] && entry[name] !== previous[name]);
  const effective = freshQuery ? mergeCampaign(previous, entry) : previous;
  const savedAt = saved && !freshQuery ? saved.savedAt : now;
  const record = { version: 4, savedAt, expiresAt: savedAt + attributionLifetime, ...effective, firstTouch };
  const serialized = JSON.stringify(record);
  persist(local, serialized, migrated);
  persist(session, serialized, migrated);
  if (currentPage) {
    documentCampaignUrl = campaignUrl;
    memoryRecord = record;
  }
  return { ...record, firstTouch: { ...firstTouch }, latestPaid: isValidPaidAttribution(effective) ? { ...effective } : null };
}

export const getAttribution = readAttribution;

export function isValidPaidAttribution(value) {
  const safe = sanitizeAttribution(value);
  return Boolean(safe.gclid || safe.gbraid || safe.wbraid ||
    (paidSources.has(safe.utmSource.toLowerCase()) && paidMedia.has(safe.utmMedium.toLowerCase()) && safe.utmCampaign));
}

export function effectiveAttribution(value) {
  if (value?.version === 4) return sanitizeAttribution(value);
  return sanitizeAttribution(value?.latestPaid || value?.firstTouch || value);
}

export function getFormFields(value = readAttribution()) {
  const fields = effectiveAttribution(value);
  return Object.fromEntries(formFieldNames.map(name => [name, fields[name]]));
}

export function inquiryAttributionFields(value) {
  const first = sanitizeAttribution(value?.firstTouch || value);
  return {
    ...effectiveAttribution(value),
    firstLandingPath: first.landingPath,
    firstReferrerHost: first.referrerHost,
    firstUtmSource: first.utmSource,
    firstUtmMedium: first.utmMedium,
    firstUtmCampaign: first.utmCampaign,
  };
}

export function syncFormHiddenFields(formEl, value) {
  if (!formEl?.matches?.("form")) return;
  for (const [name, fieldValue] of Object.entries(getFormFields(value))) {
    let input = formEl.querySelector('input[type="hidden"][name="' + name + '"]');
    if (!input) {
      input = formEl.ownerDocument.createElement("input");
      input.type = "hidden";
      input.name = name;
      formEl.appendChild(input);
    }
    input.value = fieldValue;
  }
}

export function appendToFormData(formData, value = readAttribution()) {
  try {
    const fields = inquiryAttributionFields(value);
    for (const name of inquiryAttributionFieldNames) {
      // Only the Worker's camelCase fields have these shorter limits.
      const limit = /LandingPath$/i.test(name) ? 300 : /ReferrerHost$/i.test(name) ? 120 :
        /^(firstUtm|utm[A-Z])/.test(name) ? 80 : 500;
      formData.set(name, fields[name].slice(0, limit));
    }
    const location = globalThis.window?.location;
    const sourcePath = safePagePath(httpUrl(formData.get("source"))?.pathname);
    const page = safePagePath(location?.pathname) || sourcePath || "/";
    const product = formData.get("formVariant") === "product-role-v2";
    // React appends interestRoute immediately after this call. Mirror its two
    // sources here. A quick form already has the explicit route in FormData.
    const route = formData.get("interestRoute") ?? (product ? analyticsProductSlug(sourcePath || page) :
      safeInterestRoute(new URLSearchParams(location?.search).get("route")));
    formData.set("inquiry_page", page);
    formData.set("first_landing_page", safePagePath(fields.firstLandingPath));
    formData.set("first_referrer_host", fields.firstReferrerHost);
    formData.set("session_landing_page", tabEntry.path || page);
    formData.set("session_referrer_host", tabEntry.host);
    formData.set("channel", tabEntry.channel);
    formData.set("form_type", product ? "landing_quick" : "commission_full");
    formData.set("interest_route", route);
  } catch { /* Optional attribution must never prevent a submission. */ }
  return formData;
}

const leadEvent = "generate_lead";
const successEvent = "wy_inquiry_submit_success";
const inquiryId = /^WY-[0-9]{8}-[A-F0-9]{8}$/;
const reported = new Map();

// Keep independent receipt lists so reporting one event never consumes the other.
// Reserve before calling vendor code, which can throw after accepting an event.
function firstReport(event, reference) {
  const key = "weieryang-reported-" + event + "-v1";
  const stores = [browserStorage("localStorage"), browserStorage("sessionStorage")];
  const seen = new Set(reported.get(event));
  for (const store of stores) {
    const saved = readStored(store, key);
    if (Array.isArray(saved)) {
      for (const id of saved.slice(-100)) if (typeof id === "string" && inquiryId.test(id)) seen.add(id);
    }
  }
  if (seen.has(reference)) return false;
  const recent = [...seen, reference].slice(-100);
  reported.set(event, recent);
  for (const store of stores) {
    try { store?.setItem(key, JSON.stringify(recent)); } catch { /* Memory still covers this page. */ }
  }
  return true;
}

function campaignText(value) {
  const text = cleanText(value, 256);
  return /@|%(?:25)*40|\+\d(?:[ ().-]*\d){6,}/.test(text) ? "" : text;
}

function eventProjectType(value) {
  return analyticsProjectTypes.includes(value) || value === "custom-outdoor-sculpture" ? value : "unspecified";
}

// Build from allowed fields only. React's legacy arguments can include contact
// details and an arbitrary project label from an old draft.
function conversionPayload(entry) {
  if (window.wyAdsConsent?.getState?.()?.allowed !== true) return;
  const { event, event_id: id, form_name: name, project_type: project } = entry;
  if (typeof id !== "string" || !inquiryId.test(id)) return;
  const payload = { event, event_id: id, project_type: eventProjectType(project), user_data: null };
  if (event === leadEvent) {
    if (!["private_commission_brief", "product_inquiry", "landing_quick"].includes(name)) return;
    if (name === "landing_quick" && window.location.origin !== "https://weieryangart.com") return;
    payload.form_name = name;
    payload.language = typeof entry.language === "string" && /^[a-z]{2}$/.test(entry.language) ? entry.language : "";
    if (name !== "landing_quick") {
      for (const key of ["lead_source", "campaign_name", "ad_code", "creative_variant"]) {
        payload[key] = campaignText(entry[key]);
      }
      payload.has_attachments = entry.has_attachments === true;
      if (name === "product_inquiry" && analyticsProductSlugs.includes(entry.product_slug)) payload.product_slug = entry.product_slug;
    }
  } else {
    if (!["commission_full", "landing_quick"].includes(entry.form_type)) return;
    payload.inquiry_id = id;
    payload.form_type = entry.form_type;
    payload.inquiry_page = payload.page_path = safePagePath(entry.page_path) || safePagePath(window.location.pathname) || "/";
    payload.route = safeInterestRoute(entry.route);
  }
  return firstReport(event, id) ? payload : undefined;
}

// Cache-key variants of this module can share a layer. Keep a single active
// filter on that layer even when a vendor wraps push after the first receipt.
const guardKey = Symbol.for("weieryang.inquiryGuard");
function guardInquiryLayer() {
  let layer = window.dataLayer ||= [];
  const guard = { push: guardedPush };
  let push = Array.prototype.push;
  try {
    if (typeof layer.push === "function") push = layer.push;
    if (layer[guardKey]?.push === push) return layer;
    layer[guardKey] = guard;
    layer.push = guardedPush;
  } catch {
    // React still calls push even on a frozen queue. Preserve queued entries.
    layer = window.dataLayer = Array.isArray(layer) ? layer.slice() : [];
    layer[guardKey] = guard;
    layer.push = guardedPush;
  }
  return layer;

  function guardedPush(...entries) {
    if (layer[guardKey] !== guard) return push.apply(this, entries);
    const forwarded = [];
    let handled = false;
    let success;
    for (const entry of entries) {
      if (entry?.event !== leadEvent && entry?.event !== successEvent) {
        forwarded.push(entry);
        continue;
      }
      handled = true;
      try {
        if (entry.event === leadEvent && guard.pending && entry.form_name === guard.expectedForm) {
          success = { ...guard.pending, event_id: entry.event_id };
          guard.pending = undefined;
        }
        const payload = conversionPayload(entry);
        if (payload) forwarded.push(payload);
      } catch { /* Missing consent or broken analytics must fail closed. */ }
    }
    if (!handled) return push.apply(this, entries);
    let result = layer.length;
    try {
      if (forwarded.length) result = push.apply(this, forwarded);
    } catch { /* A vendor can throw after delivery was confirmed. */ }
    if (success) pushInquiryConversion(success);
    return result;
  }
}

export function pushInquiryConversion(entry) {
  try { guardInquiryLayer().push(entry); } catch { /* Reporting is optional. */ }
}

export function pushInquirySubmitSuccess({ formType, pagePath, route, projectType, reference } = {}) {
  try {
    if (formType !== "commission_full" && formType !== "landing_quick") return;
    const layer = guardInquiryLayer();
    const success = {
      event: successEvent, form_type: formType, page_path: safePagePath(pagePath),
      route: safeInterestRoute(route || new URLSearchParams(window.location.search).get("route")),
      project_type: eventProjectType(projectType),
    };
    if (reference) {
      layer.push({ ...success, event_id: reference });
      return;
    }
    // React supplies the WY reference only on its next, synchronous lead push.
    const guard = layer[guardKey];
    guard.expectedForm = formType === "commission_full" ? "private_commission_brief" : "product_inquiry";
    guard.pending = success;
    queueMicrotask(() => { if (guard.pending === success) guard.pending = undefined; });
  } catch { /* A confirmed delivery stays successful even without analytics. */ }
}

if (typeof window !== "undefined") {
  window.wyAttribution = Object.freeze({
    readAttribution, getAttribution, getFormFields, syncFormHiddenFields, appendToFormData, pushInquirySubmitSuccess,
  });
  readAttribution();
}

export function analyticsAttribution(value) {
  const safe = effectiveAttribution(value);
  return {
    lead_source: campaignText(safe.utmSource) || (safe.fbclid ? "facebook" : "website"),
    campaign_name: campaignText(safe.utmCampaign),
    ad_code: campaignText(safe.utmId),
    creative_variant: campaignText(safe.utmContent),
  };
}

export function inquirySource(href, canonicalPath = "/commission/") {
  // Accept only site paths. The full brief retains its canonical default.
  const path = safePagePath(canonicalPath);
  if (!path) return "";
  try { return new URL(path, new URL(href).origin).href; } catch { return ""; }
}

export const analyticsProjectTypes = Object.freeze(["hotel-lobby-atrium", "hotel-resort-entrance", "resort-landscape-poolside", "landscape", "public-art", "water-feature", "private-estate", "other-custom"]);
const legacyProjectIds = ["hotel-resort-entrance", "landscape", "public-art", "water-feature", "private-estate", "other-custom"];

export function analyticsProjectType(value, optionGroups) {
  if (typeof value !== "string") return "unspecified";
  for (const options of optionGroups) {
    const index = options.indexOf(value);
    const ids = options.length === 8 ? analyticsProjectTypes : options.length === 6 ? legacyProjectIds : [];
    if (index >= 0 && ids[index]) return ids[index];
  }
  // Old drafts remain submit-able, but their arbitrary strings are not events.
  return "unspecified";
}
