import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Users } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { FooterManagers } from "@/components/layout/FooterManagers";

export async function Footer() {
  const t = await getTranslations("footer");
  const brand = await getTranslations("brand");
  const nav = await getTranslations("nav");
  const year = new Date().getFullYear();

  const links = [
    { href: "/", label: nav("home") },
    { href: "/services", label: nav("services") },
    { href: "/compliance", label: nav("compliance") },
    { href: "/contact", label: nav("contact") },
  ] as const;

  return (
    <footer className="relative overflow-hidden border-t border-zinc-800/80 bg-zinc-950">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
      <div className="max-w-7xl relative mx-auto px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg font-semibold text-zinc-50">
              {brand("primary")}
              <span className="ml-1 font-normal text-zinc-400">{brand("secondary")}</span>
            </div>
            <div className="mt-1 text-sm text-zinc-400">{t("tagline")}</div>
            <div className="mt-3 text-sm text-zinc-500">{brand("legalName")}</div>
          </div>

          <div>
            <div className="mb-3 text-sm font-medium text-zinc-500">
              {t("quickLinks")}
            </div>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition hover:text-zinc-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-sm font-medium text-zinc-500">
              {t("managers")}
            </div>
            <FooterManagers />
            <a
              href={CONTACT.telegram.community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-200"
            >
              <Users className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{t("community")}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-800/60 pt-6 text-center">
          <div className="text-xs text-zinc-600">
            © {year} {t("company")}. {t("rights")}
          </div>
        </div>
      </div>
    </footer>
  );
}
