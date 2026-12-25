import Image from "next/image";
import { todaysSpecials } from "@/data/menu";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

export function SpecialsShowcase() {
  return (
    <section className="wrap py-20 sm:py-28">
      <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="h-section">Today’s specials</h2>
        <p className="max-w-[52ch] text-lg text-ink/80">
          Small batches that change with the seasons. Order ahead, or drop by early before they’re gone.
        </p>
      </div>
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8">
        {todaysSpecials.map((special) => (
          <article key={special.id}>
            <div className="relative aspect-[5/4] overflow-hidden bg-linen">
              <Image
                src={special.image}
                alt={special.title}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <div className="mt-6 flex items-baseline justify-between gap-4">
              <h3 className="text-[1.75rem] sm:text-3xl">{special.title}</h3>
              <p className="text-xl tabular-nums">${special.price.toFixed(2)}</p>
            </div>
            <p className="mt-2 max-w-[48ch] text-ink/80">{special.description}</p>
            <div className="mt-4 flex items-center gap-6">
              <AddToCartButton
                item={{
                  id: special.id,
                  name: special.title,
                  price: special.price,
                  category: "Today’s specials",
                  image: special.image
                }}
              />
              <span className="text-ink/75">{special.available}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
