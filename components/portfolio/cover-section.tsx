import Image from "next/image";
import {getTranslations} from "next-intl/server";

import {CoverAccentSelector} from "@/components/portfolio/cover-accent-selector";
import {coverAccents, coverSrc} from "@/data/cover";

export async function CoverSection() {
  const t = await getTranslations("Cover");

  return (
    <section
      className="relative mx-2 mt-1 h-52 overflow-hidden bg-muted sm:h-56"
      aria-label={t("ariaLabel")}
    >
      {/* Crop the GIF's 39px black bars around the 250px scene on narrow screens. */}
      <div className="absolute inset-x-0 -inset-y-[16%]">
        <Image alt="" className="object-cover" fill loading="eager" src={coverSrc} unoptimized/>
      </div>
      <CoverAccentSelector
        ariaLabel={t("selectorLabel")}
        labels={coverAccents.map((accent) => t(`accentOptions.${accent}`))}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/30 via-transparent to-transparent"/>
    </section>
  );
}
