import Image from "next/image";
import { bakery } from "@/lib/bakery";
import { photo } from "@/lib/images";

const feed = [
  { src: photo("1541167760496-1628856ab772", 800), alt: "Latte art being poured" },
  { src: photo("1509365465985-25d11c17e812", 800), alt: "Cinnamon swirls with pearl sugar" },
  { src: photo("1559620192-032c4bc4674e", 800), alt: "Blackberry cake with lilac" },
  { src: photo("1509440159596-0249088772ff", 800), alt: "Seeded and rye loaves with wheat" },
  { src: photo("1565958011703-44f9829ba187", 800), alt: "Slice of raspberry layer cake" }
];

export function SocialFeed() {
  return (
    <section className="py-20 sm:py-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="h-section">Follow along on Instagram</h2>
          <p className="mt-3 text-lg text-ink/80">
            Early mornings, latte art and what’s cooling on the racks. Share yours with #SweetCrumbJoy.
          </p>
        </div>
        <a href={bakery.instagram} target="_blank" rel="noreferrer" className="btn-outline">
          @sweetcrumbbakery
        </a>
      </div>
      <ul
        tabIndex={0}
        aria-label="Photos from Instagram"
        className="no-scrollbar mt-10 flex snap-x gap-2 overflow-x-auto px-5 sm:px-10 xl:mx-auto xl:grid xl:max-w-[1280px] xl:grid-cols-5"
      >
        {feed.map((item) => (
          <li
            key={item.src}
            className="relative aspect-square w-[68vw] max-w-[320px] flex-none snap-center overflow-hidden bg-oat xl:w-auto xl:max-w-none"
          >
            <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(min-width: 1280px) 20vw, 320px" />
          </li>
        ))}
      </ul>
    </section>
  );
}
