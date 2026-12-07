import SiteHeader from "@/components/public/navigation/SiteHeader";
import SiteFooter from "@/components/public/footer/SiteFooter";
import HashScroll from "@/components/public/shared/HashScroll";
import ThemeApplicator from "@/components/public/shared/ThemeApplicator";
import { getNavigation, getWebsite } from "@/lib/api/public";

export default async function PublicLayout({ children }) {
  let website = null;
  let navigation = {};

  try {
    [website, navigation] = await Promise.all([getWebsite(), getNavigation()]);
  } catch {
    website = {
      site_title: "Site",
      theme: {},
      header_config: {},
      footer_config: {},
      social_links: {},
      contact_info: {},
    };
  }

  if (website?.maintenance_mode) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink px-6 text-center text-chalk">
        <div>
          <p className="display text-3xl font-semibold">We will be right back</p>
          <p className="mt-3 text-white/60">The site is temporarily under maintenance.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <ThemeApplicator theme={website?.theme} />
      <HashScroll />
      <SiteHeader website={website} navigation={navigation} />
      <main className="flex-1">{children}</main>
      <SiteFooter website={website} navigation={navigation} />
    </div>
  );
}
