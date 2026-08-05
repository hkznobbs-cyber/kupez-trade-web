import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Mail, Send } from "lucide-react";

const TELEGRAM_URL = "https://t.me/kjim2036";
const EMAIL = "hkznobbs@gmail.com";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const year = new Date().getFullYear();

  const links = [
    { href: "/", label: nav("home") },
    { href: "/services", label: nav("services") },
    { href: "/categories", label: nav("categories") },
    { href: "/compliance", label: nav("compliance") },
    { href: "/contact", label: nav("contact") },
  ] as const;

  return (
    <footer className="section-navy border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="text-lg font-bold text-white">Kupez Trade</div>
            <div className="mt-1 text-sm text-gold">{t("tagline")}</div>
            <div className="mt-3 text-sm text-slate-400">{t("company")}</div>
          </div>

          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {t("quickLinks")}
            </div>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
              {t("contact")}
            </div>
            <ul className="space-y-2">
              <li>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-gold"
                >
                  <Send className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>@kjim2036</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-gold"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span>{EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <div className="text-xs text-slate-500">
            © {year} Kupez Trade. {t("rights")}
          </div>
        </div>
      </div>
    </footer>
  );
}
