import Image from "next/image";
import { bakery } from "@/lib/bakery";
import { photo } from "@/lib/images";

const feed = [
  { src: photo("1607478900766-efe13248b125", 800), alt: "Cupcakes with swirled pink and blue icing" },
  { src: photo("1464349095431-e9a21285b5f3", 800), alt: "Rainbow layer cake covered in sprinkles" },
  { src: photo("1621303837174-89787a7d4729", 800), alt: "Pink drip cake with an ice cream cone on top" },
  { src: photo("1486427944299-d1955d23e34d", 800), alt: "Row of cupcakes with turquoise frosting" },
  { src: photo("1488477181946-6428a0291777", 800), alt: "Strawberry cream pots" }
];

export function SocialFeed() {
  return (
    <section className="py-16 sm:py-24">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="h-section">Follow along on Instagram</h2>
          <p className="mt-3 text-lg text-ink/80">
            Daily proofs, latte art and happy customers. Share yours with #SweetCrumbJoy.
          </p>
        </div>
        <a href={bakery.instagram} target="_blank" rel="noreferrer" className="btn-outline">
          @sweetcrumbbakery
        </a>
      </div>
      <ul
        tabIndex={0}
        aria-label="Photos from Instagram"
        className="no-scrollbar mt-10 flex snap-x gap-4 overflow-x-auto px-5 sm:px-8 xl:mx-auto xl:grid xl:max-w-[1240px] xl:grid-cols-5"
      >
        {feed.map((item) => (
          <li
            key={item.src}
            className="relative aspect-square w-[68vw] max-w-[320px] flex-none snap-center overflow-hidden rounded-[2rem] bg-sugar xl:w-auto xl:max-w-none"
          >
            <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(min-width: 1280px) 20vw, 320px" />
          </li>
        ))}
      </ul>
    </section>
  );
}
