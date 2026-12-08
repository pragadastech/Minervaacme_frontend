const SECTION_ALIASES = {
  dedication: "people",
};

export function resolveSectionId(rawId) {
  const id = decodeURIComponent(String(rawId || "").replace(/^#/, "")).trim();
  if (!id) return "";
  return SECTION_ALIASES[id.toLowerCase()] || id;
}

/** One clean native smooth scroll to the section top. */
export function scrollToSection(hash, { behavior = "smooth" } = {}) {
  if (typeof window === "undefined") return false;

  const id = resolveSectionId(hash);
  if (!id) return false;

  const el = document.getElementById(id);
  if (!el) return false;

  el.scrollIntoView({ behavior, block: "start" });
  return true;
}

export function getHashId(href) {
  if (!href || typeof href !== "string") return null;
  const i = href.indexOf("#");
  if (i < 0) return null;
  const id = resolveSectionId(href.slice(i + 1));
  return id || null;
}

/** True when a hash link targets the current page. */
export function isSamePageHash(href, pathname = "/") {
  if (!href || typeof href !== "string" || !href.includes("#")) return false;
  const pathPart = href.split("#")[0].trim();
  if (!pathPart || pathPart === "/" || pathPart === ".") {
    return pathname === "/" || pathname === "";
  }
  try {
    if (/^https?:\/\//i.test(pathPart)) {
      const url = new URL(pathPart);
      return (
        url.origin === window.location.origin &&
        (url.pathname === pathname ||
          (url.pathname === "/" && pathname === "/"))
      );
    }
  } catch {
    return false;
  }
  return pathPart === pathname || (pathPart === "/" && pathname === "/");
}

/** Normalize public nav labels/hrefs (Dedication → People). */
export function normalizeNavItem(item) {
  if (!item) return item;
  let label = item.label || "";
  let href = item.href || "";
  const blob = `${label} ${href}`.toLowerCase();

  if (blob.includes("dedication") || href.toLowerCase().includes("#dedication")) {
    label = "People";
    href = href
      ? href.replace(/#dedication/gi, "#people")
      : "/#people";
    if (!href.includes("#")) href = "/#people";
  }

  if (label.trim().toLowerCase() === "dedication") {
    label = "People";
    if (!href || href === "#" || href === "/") href = "/#people";
  }

  if (href.startsWith("#")) href = `/${href}`;

  return { ...item, label, href };
}
