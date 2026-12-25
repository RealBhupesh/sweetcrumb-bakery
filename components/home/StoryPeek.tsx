import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/images";

const promises = [
  "72-hour laminated croissants with cultured butter",
  "Fair-trade chocolate from small-batch makers",
  "House-milled grains and a wild sourdough starter",
  "5% of profits donated to Willowbrook Food Pantry"
];

export function StoryPeek() {
  return (
    <section className="py-16 sm:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative pb-[18%] pr-[14%]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sugar">
            <Image
              src={photo("1517686469429-8bdb88b9f907")}
              alt="Hands kneading dough on a floured table"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 520px, 86vw"
            />
          </div>
          <div className="cookie absolute bottom-0 right-0 aspect-square w-[52%] bg-page p-2.5">
            <div className="cookie relative h-full w-full">
              <Image
                src={photo("1530610476181-d83430b64dcd", 800)}
                alt="A pile of fresh croissants"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 310px, 50vw"
              />
            </div>
          </div>
        </div>
        <div>
          <h2 className="h-section">It started with a pop‑up and a promise to bake better together</h2>
          <p className="mt-5 text-lg text-ink/85">
            Founder Amara Collins opened SweetCrumb to bring artisanal pastries back to her hometown. From sourcing
            local heirloom grains to composting every leftover crumb, we bake with intention for the people and planet
            we love.
          </p>
          <ul className="mt-7 border-t-2 border-ink/10">
            {promises.map((promise) => (
              <li key={promise} className="border-b-2 border-ink/10 py-3.5 text-lg font-bold">
                {promise}
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn-outline mt-8">
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
