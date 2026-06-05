import DefaultTheme from "vitepress/theme";
import "./custom.css";

function resolveHeadingId(rawId: string): string | null {
  const id = decodeURIComponent(rawId.replace(/^#/, "").trim());
  if (!id) return null;
  if (document.getElementById(id)) return id;
  // VitePress prefixes numeric headings with _ (e.g. #_1-getting-started)
  if (/^\d/.test(id) && document.getElementById(`_${id}`)) return `_${id}`;
  if (id.startsWith("_") && document.getElementById(id.slice(1))) return id.slice(1);
  return id;
}

function scrollToHash(hash: string, smooth = true) {
  const resolved = resolveHeadingId(hash);
  if (!resolved) return;
  const el = document.getElementById(resolved);
  if (!el) return;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

export default {
  extends: DefaultTheme,
  enhanceApp({ router }) {
    if (typeof window === "undefined") return;

    // Manual TOC links: #1-foo → #_1-foo when VitePress uses a numeric prefix
    document.addEventListener("click", (event) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor || anchor.getAttribute("href") === "#") return;
      const href = anchor.getAttribute("href") ?? "";
      const rawId = href.slice(1);
      const resolved = resolveHeadingId(href);
      if (resolved && resolved !== rawId) {
        event.preventDefault();
        history.pushState(null, "", `#${resolved}`);
        scrollToHash(`#${resolved}`);
      }
    });

    const previousAfterRouteChange = router.onAfterRouteChange;
    router.onAfterRouteChange = (href: string) => {
      previousAfterRouteChange?.(href);
      const hash = new URL(href, "http://local").hash;
      if (hash) requestAnimationFrame(() => scrollToHash(hash, false));
    };

    if (location.hash) {
      requestAnimationFrame(() => scrollToHash(location.hash, false));
    }
  },
};
