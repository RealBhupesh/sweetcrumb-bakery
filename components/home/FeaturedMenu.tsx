import Link from "next/link";
import { menuCategories } from "@/data/menu";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

const featured = menuCategories.flatMap((category) =>
  category.items.slice(0, 1).map((item) => ({ category: category.name, item }))
);

export function FeaturedMenu() {
  return (
    <section className="wrap py-16 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <h2 className="h-section text-brand">What to order first</h2>
        <Link href="/menu" className="btn-outline">
          See the full menu
        </Link>
      </div>
      <ul className="mt-10 border-b-2 border-ink">
        {featured.map(({ category, item }) => (
          <li
            key={item.id}
            className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-t-2 border-ink py-6 lg:grid-cols-[1.3fr_1fr_6.5rem_auto] lg:gap-x-10"
          >
            <h3 className="col-span-2 text-[clamp(1.9rem,3.3vw,3.25rem)] lg:col-span-1">{item.name}</h3>
            <p className="col-span-2 max-w-[38ch] lg:col-span-1">{item.description}</p>
            <p className="text-2xl font-extrabold tabular-nums">${item.price.toFixed(2)}</p>
            <AddToCartButton
              variant="text"
              item={{ id: item.id, name: item.name, price: item.price, category, image: item.image }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
