import Image from "next/image";
import { todaysSpecials } from "@/data/menu";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

export function SpecialsShowcase() {
  return (
    <section className="py-16 sm:py-24">
      <div className="wrap">
        <div className="max-w-2xl">
          <h2 className="h-section">Today’s specials</h2>
          <p className="mt-3 text-lg text-ink/80">
            Small batches that change with the seasons and sell out fast. Order ahead, or drop by early.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {todaysSpecials.map((special) => (
            <article key={special.id} className="grid overflow-hidden rounded-[2rem] bg-custard sm:grid-cols-2">
              <div className="relative min-h-[260px] sm:min-h-[380px]">
                <Image
                  src={special.image}
                  alt={special.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="flex flex-col items-start p-7">
                <p className="font-bold text-cherry">{special.available}</p>
                <h3 className="mt-2 text-3xl">{special.title}</h3>
                <p className="mt-3 text-ink/85">{special.description}</p>
                <p className="mb-5 mt-auto pt-6 font-display text-4xl leading-none">${special.price.toFixed(2)}</p>
                <AddToCartButton
                  item={{
                    id: special.id,
                    name: special.title,
                    price: special.price,
                    category: "Today’s specials",
                    image: special.image
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
