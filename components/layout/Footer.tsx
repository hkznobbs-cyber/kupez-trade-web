import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Users } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { FooterManagers } from "@/components/layout/FooterManagers";
import { AmbientMeshBackground } from "@/components/ui/AmbientMeshBackground";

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
    <footer className="relative overflow-hidden border-t border-ocean-surface/80 bg-ocean-deep/90 backdrop-blur-md">
      <AmbientMeshBackground variant="subtle" />
      <div className="container relative mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg font-bold text-white">
              {brand("primary")}
              <span className="ml-1 font-normal text-slate-400">{brand("secondary")}</span>
            </div>
            <div className="mt-1 text-sm text-slate-400">{t("tagline")}</div>
            <div className="mt-3 text-sm text-slate-500">{brand("legalName")}</div>
          </div>

          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
              {t("quickLinks")}
            </div>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-slate-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500">
              {t("managers")}
            </div>
            <FooterManagers />
            <a
              href={CONTACT.telegram.community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              <Users className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span>{t("community")}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-ocean-surface/60 pt-6 text-center">
          <div className="text-xs text-slate-600">
            © {year} {t("company")}. {t("rights")}
          </div>
        </div>
      </div>
    </footer>
  );
}
