import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Shield,
  FileText,
  Info,
  MessageSquare,
  Users,
  Link2,
} from "lucide-react";
import { normalizeNavItem } from "@/lib/scroll";

function navIconFor(item) {
  const key = `${item.label || ""} ${item.href || ""}`.toLowerCase();
  if (key.includes("privacy")) return Shield;
  if (key.includes("term")) return FileText;
  if (key.includes("about")) return Info;
  if (key.includes("contact")) return MessageSquare;
  if (key.includes("people") || key.includes("dedication")) return Users;
  return Link2;
}

function FooterNavLink({ item }) {
  const normalized = normalizeNavItem(item);
  const Icon = navIconFor(normalized);
  const className =
    "inline-flex items-center gap-2.5 text-white/70 transition hover:text-white";
  const content = (
    <>
      <Icon className="h-4 w-4 shrink-0 text-white/45" strokeWidth={1.75} aria-hidden />
      <span>{normalized.label}</span>
    </>
  );

  if (typeof normalized.href === "string" && normalized.href.includes("#")) {
    return (
      <a href={normalized.href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={normalized.href || "/"} className={className}>
      {content}
    </Link>
  );
}

export default function SiteFooter({ website, navigation }) {
  const footer = website?.footer_config || {};
  const social = website?.social_links || {};
  const items = (navigation?.footer?.items || []).map(normalizeNavItem);
  const contact = website?.contact_info || {};

  return (
    <footer className="border-t border-border bg-ink text-chalk">
      <div className="container-site grid gap-10 py-12 sm:gap-12 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="display text-xl font-semibold sm:text-2xl">
            {website?.site_title || "Site"}
          </div>
          {website?.tagline && (
            <p className="mt-3 max-w-sm text-sm text-white/60">{website.tagline}</p>
          )}
          {footer.showSocial !== false && Object.keys(social).length > 0 && (
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/70">
              {Object.entries(social).map(([network, url]) =>
                url ? (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="capitalize hover:text-white"
                  >
                    {network}
                  </a>
                ) : null
              )}
            </div>
          )}
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">
            Navigate
          </p>
          <ul className="space-y-3 text-sm">
            {items.map((item) => (
              <li key={item.id}>
                <FooterNavLink item={item} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">
            Contact
          </p>
          <ul className="space-y-3 break-words text-sm text-white/70">
            {contact.email && (
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-start gap-2.5 transition hover:text-white"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-white/45"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span>{contact.email}</span>
                </a>
              </li>
            )}
            {contact.phone && (
              <li>
                <a
                  href={`tel:${String(contact.phone).replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-start gap-2.5 transition hover:text-white"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-white/45"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <span>{contact.phone}</span>
                </a>
              </li>
            )}
            {contact.address && (
              <li className="inline-flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/45"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <span>{contact.address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:py-6">
          <span>
            {footer.copyright ||
              `© ${new Date().getFullYear()} ${website?.site_title || ""}`}
          </span>
        </div>
      </div>
    </footer>
  );
}
