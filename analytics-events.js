import { isCommissionPath, safeInterestRoute, analyticsProductSlug } from "./attribution.js";

export function resolveCtaLocation(link) {
  const marked = link.closest("[data-cta-location]")?.dataset.ctaLocation?.trim();
  if (marked) return marked;
  if (link.closest("#wy-contact-rail, .wy-contact-rail")) return "contact_rail";
  if (link.closest("footer, [role=contentinfo], .wy-footer, .site-footer")) return "footer";
  if (link.closest("header, [role=banner], .mobile-menu, .wy-nav, .site-header")) return "header_nav";
  if (link.closest("form, #product-inquiry, .commission-form-section")) return "inquiry_form";
  if (link.closest('#hero, .hero, [data-hero], section[class*="-hero"], .hero-actions, .hero-cta')) return "hero";
  return "page_body";
}

// ES modules run once per URL; this guard also covers duplicate script tags
// with different cache keys without double-counting views or clicks.
if (!window.__weieryangAnalyticsReady) {
  window.__weieryangAnalyticsReady = true;
  const track = details => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ ...details, page_path: window.location.pathname });
  };

  if (isCommissionPath(window.location.pathname)) {
    track({ event: "commission_view", form_name: "private_commission_brief" });
  }
  const productSlug = analyticsProductSlug(window.location.pathname);
  if (productSlug) {
    track({ event: "product_view", product_slug: productSlug, form_name: "product_inquiry" });
  }

  document.addEventListener("click", event => {
    const link = event.target?.closest?.("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") || "";
    let target;
    try { target = new URL(href, window.location.href); } catch { return; }

    if (target.protocol === "mailto:") {
      track({ event: "contact_click", contact_method: "email" });
      track({ event: "wy_email_click", cta_location: resolveCtaLocation(link) });
    } else if (target.protocol === "tel:") {
      track({ event: "contact_click", contact_method: "phone" });
    } else if (target.protocol === "https:" && ["wa.me", "api.whatsapp.com"].includes(target.hostname)) {
      track({ event: "contact_click", contact_method: "whatsapp" });
      track({ event: "wy_whatsapp_click", cta_location: resolveCtaLocation(link) });
    } else if (target.protocol === "tg:" || (target.protocol === "https:" && ["t.me", "telegram.me", "telegram.dog"].includes(target.hostname))) {
      track({ event: "contact_click", contact_method: "telegram" });
      track({ event: "wy_telegram_click", cta_location: resolveCtaLocation(link) });
    } else if (target.origin === window.location.origin && isCommissionPath(target.pathname)) {
      track({ event: "commission_open", interest_route: safeInterestRoute(target.searchParams.get("route")) });
    } else if (target.origin === window.location.origin && target.hash === "#product-inquiry" && analyticsProductSlug(target.pathname)) {
      track({ event: "product_inquiry_open", form_name: "product_inquiry", product_slug: analyticsProductSlug(target.pathname) });
    }
  });
}
