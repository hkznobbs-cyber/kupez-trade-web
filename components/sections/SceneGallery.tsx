import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { accentSegments } from "@/lib/text";

export async function SceneGallery() {
  const quote = await getTranslations("quote");
  const bases = await getTranslations("bases");
  const logistics = await getTranslations("services.visuals.logistics");
  const modes = logistics.raw("modes") as string[];
  const chinaPoints = bases.raw("china.points") as string[];

  const scenes = [
    {
      src: "/images/warehouse.jpg",
      label: `${bases("china.city")} · ${bases("china.role")}`,
      caption: chinaPoints[2] ?? bases("china.text"),
      alt: chinaPoints[2] ?? bases("china.text"),
    },
    {
      src: "/images/ship.jpg",
      label: `${logistics("from")} → ${logistics("to")} · ${modes.join(" · ")}`,
      caption: quote("text"),
      alt: quote("imageAlt"),
    },
  ];

  return (
    <section aria-label={quote("imageAlt")} className="bg-paper">
      {scenes.map((scene) => (
        <figure key={scene.src}>
          <div className="duotone-wrap relative h-[72vh] min-h-[440px] overflow-hidden">
            <Image src={scene.src} alt={scene.alt} fill sizes="100vw" className="duotone object-cover" />
          </div>
          <figcaption className="frame flex flex-col gap-3 py-6 md:flex-row md:items-baseline md:justify-between md:py-8">
            <p className="label text-ink-muted">{scene.label}</p>
            <p className="display max-w-xl text-[clamp(1.7rem,3vw,2.7rem)]">
              {accentSegments(scene.caption).map((segment, index) =>
                segment.accent ? (
                  <em key={index} className="accent">
                    {segment.text}
                  </em>
                ) : (
                  <span key={index}>{segment.text}</span>
                )
              )}
            </p>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
