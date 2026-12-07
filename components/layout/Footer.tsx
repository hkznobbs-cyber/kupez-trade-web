import Image from "next/image";
import { useTranslations } from "next-intl";
import { SectionLink } from "@/components/ui/SectionLink";
import { CONTACT, SECTIONS } from "@/lib/constants";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const brand = useTranslations("brand");
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="frame grid gap-12 pb-10 pt-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image src="/brand/emblem-paper.png" alt="" width={64} height={73} className="h-[72px] w-auto" />
          <p className="display mt-8 max-w-sm text-3xl leading-tight text-paper/90">{t("tagline")}</p>
        </div>
        <nav className="md:col-span-3 md:col-start-7" aria-label="Footer">
          <ul className="space-y-3">
            {SECTIONS.map((id) => (
              <li key={id}>
                <SectionLink id={id} className="link-underline text-sm text-paper/70 hover:text-paper">
                  {nav(id)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-3 text-sm md:col-span-3">
          <a href={`mailto:${CONTACT.emails.commercial}`} className="link-underline block text-paper/70 hover:text-paper">
            {CONTACT.emails.commercial}
          </a>
          <a href={`mailto:${CONTACT.emails.suppliers}`} className="link-underline block text-paper/70 hover:text-paper">
            {CONTACT.emails.suppliers}
          </a>
          <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" className="link-underline block text-gold-light hover:text-paper">
            Telegram ↗
          </a>
        </div>
      </div>

      <div aria-hidden className="frame select-none">
        <p className="whitespace-nowrap text-center text-[20.5vw] font-light uppercase leading-[0.8] tracking-[0.08em] text-paper/[0.07] min-[1600px]:text-[328px]">
          {brand("wordmark")}
        </p>
      </div>

      <div className="frame flex flex-col gap-3 border-t border-paper/10 py-6 text-paper/50 md:flex-row md:items-center md:justify-between">
        <p className="label">{brand("names")}</p>
        <p className="label">
          © {year} {brand("legal")}. {t("rights")}
        </p>
        <SectionLink id="top" className="label text-paper/70 hover:text-gold-light">
          ↑ {t("top")}
        </SectionLink>
      </div>
    </footer>
  );
}
