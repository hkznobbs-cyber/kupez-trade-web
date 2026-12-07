import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Chapter } from "@/components/ui/Chapter";
import { CopyButton } from "@/components/ui/CopyButton";
import { Arrow } from "@/components/layout/Header";
import { CONTACT } from "@/lib/constants";

function Channel({
  title,
  sub,
  email,
  copy,
  copied,
  edge,
}: {
  title: string;
  sub: string;
  email: string;
  copy: string;
  copied: string;
  edge?: boolean;
}) {
  return (
    <div className={edge ? "border-t border-gold py-8 md:border-l md:border-t-0 md:px-8 md:py-10" : "py-8 md:py-10 md:pr-8"}>
      <p className="label text-ink-muted">{sub}</p>
      <h3 className="display mt-3 text-[clamp(1.6rem,2.4vw,2.15rem)]">{title}</h3>
      <a href={`mailto:${email}`} className="link-underline mt-5 inline-block text-[15px]">
        {email}
      </a>
      <div className="mt-4">
        <CopyButton value={email} label={copy} copiedLabel={copied} />
      </div>
    </div>
  );
}

export async function ContactManagersSection() {
  const t = await getTranslations("contact");

  return (
    <section id="contact" className="bg-paper-sheet py-28 md:py-36">
      <div className="frame">
        <Chapter index="05" label={t("label")} title={t("title")} lead={t("lead")} />
        <p className="label mt-8 text-ink-muted">{t("hours")}</p>
        <div className="mt-12 grid border-t border-gold md:grid-cols-3">
          <Channel
            title={t("channels.commercial.title")}
            sub={t("channels.commercial.sub")}
            email={CONTACT.emails.commercial}
            copy={t("copy")}
            copied={t("copied")}
          />
          <Channel
            edge
            title={t("channels.suppliers.title")}
            sub={t("channels.suppliers.sub")}
            email={CONTACT.emails.suppliers}
            copy={t("copy")}
            copied={t("copied")}
          />
          <div className="border-t border-gold py-8 md:border-l md:border-t-0 md:px-8 md:py-10">
            <p className="label text-ink-muted">{t("channels.community.sub")}</p>
            <h3 className="display mt-3 text-[clamp(1.6rem,2.4vw,2.15rem)]">{t("channels.community.title")}</h3>
            <a
              href={CONTACT.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-gold"
            >
              <span className="link-underline">{t("channels.community.action")}</span>
              <Arrow />
            </a>
          </div>
        </div>
        <p className="mt-12">
          <Link href="/contact" className="inline-flex items-center gap-3 text-[15px] font-medium">
            <span className="link-underline">{t("form.title")}</span>
            <Arrow />
          </Link>
        </p>
      </div>
    </section>
  );
}
