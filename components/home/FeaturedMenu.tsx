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
      <ul className="mt-10 border-b-[6px] border-ink">
        {featured.map(({ category, item }) => (
          <li
            key={item.id}
            className="grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-2 border-t-[6px] border-ink py-5 lg:grid-cols-[1.7fr_1fr_auto_auto] lg:gap-x-10"
          >
            <h3 className="col-span-2 text-[clamp(3.2rem,6.4vw,6.4rem)] !leading-[0.86] lg:col-span-1">{item.name}</h3>
            <p className="col-span-2 max-w-[38ch] leading-snug lg:col-span-1 lg:pb-1">{item.description}</p>
            <p className="poster text-5xl">${item.price.toFixed(2)}</p>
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
