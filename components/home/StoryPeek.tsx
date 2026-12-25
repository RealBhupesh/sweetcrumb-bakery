import Image from "next/image";
import Link from "next/link";
import { photo } from "@/lib/images";

const promises = [
  "72-hour laminated croissants with cultured butter",
  "House-milled grains and a wild sourdough starter",
  "Fair-trade chocolate from small-batch makers",
  "Produce from 12 nearby farms, and no preservatives"
];

export function StoryPeek() {
  return (
    <section className="wrap grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
      <div className="lg:order-2">
        <h2 className="h-section">Slow baking, by people who care how it’s done</h2>
        <p className="mt-6 text-lg text-ink/80">
          Founder Amara Collins opened SweetCrumb to bring artisanal pastries back to her hometown. From sourcing local
          heirloom grains to composting every leftover crumb, we bake with intention for the people and planet we love.
        </p>
        <ul className="mt-8">
          {promises.map((promise) => (
            <li key={promise} className="border-t border-ink/20 py-4 text-lg last:border-b">
              {promise}
            </li>
          ))}
        </ul>
        <Link href="/about" className="btn-outline mt-9">
          Read our story
        </Link>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden bg-linen">
        <Image
          src={photo("1517686469429-8bdb88b9f907")}
          alt="Hands kneading dough on a floured table"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 560px, 100vw"
        />
      </div>
    </section>
  );
}
