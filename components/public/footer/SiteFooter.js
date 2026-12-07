import Link from "next/link";

export default function SiteFooter({ website, navigation }) {
  const footer = website?.footer_config || {};
  const social = website?.social_links || {};
  const items = navigation?.footer?.items || [];
  const contact = website?.contact_info || {};

  return (
    <footer className="border-t border-border bg-ink text-chalk">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="display text-2xl font-semibold">{website?.site_title || "Site"}</div>
          {website?.tagline && <p className="mt-3 max-w-sm text-sm text-white/60">{website.tagline}</p>}
          {footer.showSocial !== false && Object.keys(social).length > 0 && (
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/70">
              {Object.entries(social).map(([network, url]) =>
                url ? (
                  <a key={network} href={url} target="_blank" rel="noreferrer" className="capitalize hover:text-white">
                    {network}
                  </a>
                ) : null
              )}
            </div>
          )}
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">Navigate</p>
          <ul className="space-y-3 text-sm text-white/70">
            {items.map((item) => (
              <li key={item.id}>
                {typeof item.href === "string" && item.href.includes("#") ? (
                  <a href={item.href} className="hover:text-white">
                    {item.label}
                  </a>
                ) : (
                  <Link href={item.href || "/"} className="hover:text-white">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">Contact</p>
          <ul className="space-y-3 text-sm text-white/70">
            {contact.email && <li>{contact.email}</li>}
            {contact.phone && <li>{contact.phone}</li>}
            {contact.address && <li>{contact.address}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex items-center justify-between py-6 text-xs text-white/40">
          <span>{footer.copyright || `© ${new Date().getFullYear()} ${website?.site_title || ""}`}</span>
        </div>
      </div>
    </footer>
  );
}
