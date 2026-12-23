// The project application replaces the source article when it mounts.
(() => {
  const root = document.getElementById("root");
  const link = root.querySelector("[data-commission-link]");
  function showLink() {
    const section = root.querySelector(".work-article-section");
    if (!section) return;
    if (document.documentElement.lang.startsWith("en")) section.append(link);
    else link.remove();
  }
  const observer = new MutationObserver(showLink);
  observer.observe(root, { childList: true });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  showLink();
})();
