import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/images";

export function StoryPeek() {
  return (
    <section>
      <div className="relative h-[80vw] max-h-[820px] overflow-hidden bg-yellow lg:h-[52vw]">
        <Image
          src={photo("1517686469429-8bdb88b9f907", 2200)}
          alt="Hands kneading dough on a floured table"
          fill
          className="object-cover contrast-125 grayscale mix-blend-multiply"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coal/75 to-transparent to-50%" />
        <h2 className="poster wrap absolute inset-x-0 bottom-0 pb-[0.06em] text-[23vw] !leading-[0.8] text-white lg:text-[17vw]">
          Slow dough
        </h2>
      </div>
      <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <p className="text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-brand lg:text-[2.6rem]">
          Amara Collins came home to bake bread the long way round.
        </p>
        <div>
          <div className="gap-12 text-xl leading-relaxed md:columns-2">
            <p>
              Founder Amara Collins opened SweetCrumb to bring artisanal pastries back to her hometown. The croissants
              are laminated over 72 hours with cultured butter. The sourdough rises on a wild starter and grain we mill
              in house.
            </p>
            <p className="mt-5">
              The chocolate is fair trade, from small-batch makers. Fruit and dairy come from 12 nearby farms, and
              nothing we sell has a preservative in it. From sourcing heirloom grains to composting every leftover
              crumb, we bake with intention for the people and planet we love.
            </p>
          </div>
          <Link href="/about" className="btn-primary mt-9">
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
