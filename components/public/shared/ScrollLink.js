"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getHashId, isSamePageHash, scrollToSection } from "@/lib/scroll";

function normalizeHashHref(href) {
  let value = String(href || "").trim();
  if (!value) return value;
  value = value.replace(/#dedication/gi, "#people");
  if (value.startsWith("#")) value = `/${value}`;
  return value;
}

/** Same-page hash links with one native smooth scroll. */
export default function ScrollLink({
  href = "#",
  className,
  children,
  onClick,
  ...rest
}) {
  const pathname = usePathname();
  const resolvedHref = normalizeHashHref(href);
  const isHash = resolvedHref.includes("#");

  function handleClick(event) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!isHash || !isSamePageHash(resolvedHref, pathname)) return;

    const id = getHashId(resolvedHref);
    if (!id || !document.getElementById(id)) return;

    event.preventDefault();
    document.body.style.overflow = "";

    const nextHash = `#${id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }

    scrollToSection(nextHash, { behavior: "smooth" });
  }

  if (isHash) {
    return (
      <a href={resolvedHref} className={className} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={resolvedHref || "/"} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
