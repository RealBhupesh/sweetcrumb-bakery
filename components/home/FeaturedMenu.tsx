import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/solid";
import { menuCategories } from "@/data/menu";
import { ProductCard } from "@/components/ui/ProductCard";

const featured = menuCategories.flatMap((category) =>
  category.items.slice(0, 1).map((item) => ({ category: category.name, item }))
);

export function FeaturedMenu() {
  return (
    <section className="bg-sugar">
      <div className="scallop text-page" />
      <div className="wrap pb-16 pt-14 sm:pb-24 sm:pt-20">
        <h2 className="h-section max-w-2xl">The bakes our regulars can’t stop talking about</h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ category, item }) => (
            <ProductCard key={item.id} item={item} category={category} />
          ))}
          <Link
            href="/menu"
            className="group flex min-h-[260px] flex-col justify-between rounded-[2rem] bg-awning p-8 text-white transition hover:bg-ink hover:text-page"
          >
            <span className="font-display text-4xl leading-tight">See everything on the menu</span>
            <ArrowRightIcon className="h-10 w-10 transition group-hover:translate-x-2" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="bg-page">
        <div className="scallop text-sugar" />
      </div>
    </section>
  );
}
