import Image from "next/image";
import Link from "next/link";
import { menuCategories } from "@/data/menu";
import { photo } from "@/lib/images";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

const featured = menuCategories.flatMap((category) =>
  category.items.slice(0, 1).map((item) => ({ category: category.name, item }))
);

export function FeaturedMenu() {
  return (
    <section className="grid bg-oat lg:grid-cols-2">
      <div className="relative min-h-[320px] sm:min-h-[460px]">
        <Image
          src={photo("1568254183919-78a4f43a2877", 1800)}
          alt="Pastry case filled for the morning"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <div className="px-5 py-14 sm:px-10 lg:max-w-[680px] lg:py-24 lg:pl-20">
        <h2 className="h-section">From the counter</h2>
        <p className="mt-3 text-lg text-ink/80">The bakes our regulars come back for.</p>
        <ul className="mt-8">
          {featured.map(({ category, item }) => (
            <li key={item.id} className="border-t border-ink/20 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl">{item.name}</h3>
                <p className="text-lg tabular-nums">${item.price.toFixed(2)}</p>
              </div>
              <div className="mt-1 flex items-end justify-between gap-6">
                <p className="max-w-[42ch] text-ink/75">{item.description}</p>
                <AddToCartButton
                  variant="text"
                  item={{ id: item.id, name: item.name, price: item.price, category, image: item.image }}
                />
              </div>
            </li>
          ))}
        </ul>
        <Link href="/menu" className="btn-primary mt-5">
          See the full menu
        </Link>
      </div>
    </section>
  );
}
