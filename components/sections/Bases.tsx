import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Chapter } from "@/components/ui/Chapter";
import { Clock } from "@/components/ui/Clock";
import { BASES } from "@/lib/constants";

function Column({
  city,
  country,
  role,
  text,
  points,
  timeZone,
  localTime,
  edge,
}: {
  city: string;
  country: string;
  role: string;
  text: string;
  points: string[];
  timeZone: string;
  localTime: string;
  edge?: boolean;
}) {
  return (
    <div className={edge ? "border-t border-gold py-10 md:border-l md:border-t-0 md:py-0 md:pl-12" : "py-10 md:py-0 md:pr-12"}>
      <p className="label text-ink-muted">{country}</p>
      <h3 className="display mt-3 text-[clamp(2.4rem,4vw,3.75rem)]">{city}</h3>
      <p className="label mt-4 text-gold">{role}</p>
      <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-soft">{text}</p>
      <p className="label mt-6 text-ink-muted">
        {localTime} <Clock timeZone={timeZone} className="ml-2 text-ink" />
      </p>
      <ul className="mt-8">
        {points.map((point) => (
          <li key={point} className="border-t border-gold/70 py-3 text-[15px] leading-relaxed text-ink-muted">
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function BasePair() {
  const t = await getTranslations("bases");
  const chinaPoints = t.raw("china.points") as string[];
  const russiaPoints = t.raw("russia.points") as string[];

  return (
    <div className="grid border-t border-gold md:grid-cols-2">
      <Column
        city={t("china.city")}
        country={t("china.country")}
        role={t("china.role")}
        text={t("china.text")}
        points={chinaPoints}
        timeZone={BASES.china.timeZone}
        localTime={t("localTime")}
      />
      <Column
        edge
        city={t("russia.city")}
        country={t("russia.country")}
        role={t("russia.role")}
        text={t("russia.text")}
        points={russiaPoints}
        timeZone={BASES.russia.timeZone}
        localTime={t("localTime")}
      />
    </div>
  );
}

export async function Bases() {
  const t = await getTranslations("bases");
  const compliance = await getTranslations("compliance");

  return (
    <section id="bases" className="bg-paper-deep py-28 md:py-36">
      <div className="frame">
        <Chapter index="04" label={t("label")} title={t("title")} lead={t("lead")} />
        <div className="mt-16 md:mt-20">
          <BasePair />
        </div>
        <p className="mt-10">
          <Link href="/compliance" className="link-underline label text-ink">
            {compliance("title")}
          </Link>
        </p>
      </div>
    </section>
  );
}
