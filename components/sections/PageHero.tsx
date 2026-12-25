import clsx from "clsx";
import { Cutout } from "@/components/ui/Cutout";
import type { CutoutName } from "@/lib/cutouts";

const inks = {
  red: "bg-red text-white [&_h1]:text-pink",
  yellow: "bg-yellow text-coal",
  pink: "bg-pink text-coal [&_h1]:text-red",
  blue: "bg-blue text-white [&_h1]:text-pink",
  green: "bg-green text-white [&_h1]:text-yellow"
};

// Tall and round shapes are drawn smaller so they never hide the title.
const cutoutSizes: Partial<Record<CutoutName, string>> = {
  slice: "-mb-[22%] lg:-bottom-[5vw] lg:mb-0 lg:w-[33vw]",
  danish: "-mb-[18%] lg:-bottom-[9vw] lg:mb-0 lg:w-[34vw]",
  roll: "-mb-[18%] lg:-bottom-[9vw] lg:mb-0 lg:w-[37vw]",
  croissant: "w-[112%] mb-6 lg:bottom-[1vw] lg:mb-0 lg:w-[54vw]"
};

type PageHeroProps = {
  title: string;
  description: string;
  cutout: CutoutName;
  ink: keyof typeof inks;
  /** Longer titles are set smaller so they still fit the width. */
  long?: boolean;
};

export function PageHero({ title, description, cutout, ink, long = false }: PageHeroProps) {
  return (
    <section className={clsx("relative overflow-hidden", inks[ink])}>
      <div className="wrap relative pb-0 pt-6 lg:min-h-[41vw] lg:pb-12">
        <h1
          className={clsx(
            "poster rise max-w-full !leading-[0.82]",
            long ? "text-[21vw] lg:max-w-[72%] lg:text-[12.4vw]" : "text-[29vw] lg:whitespace-nowrap lg:text-[25vw]"
          )}
        >
          {title}
        </h1>
        <p className="mt-6 max-w-[30ch] text-xl leading-normal sm:text-2xl sm:leading-normal lg:mt-8 lg:max-w-[34ch]">
          {description}
        </p>
        <Cutout
          name={cutout}
          priority
          sizes="(min-width: 1024px) 46vw, 90vw"
          className={clsx(
            "settle ml-auto mt-4 w-[82%] max-w-none translate-x-[6%] lg:absolute lg:right-0 lg:mt-0",
            cutoutSizes[cutout] ?? "-mb-[18%] lg:-bottom-[8vw] lg:mb-0 lg:w-[43vw]"
          )}
        />
      </div>
    </section>
  );
}
