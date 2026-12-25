import Image from "next/image";
import { MenuItem } from "@/data/menu";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

type ProductCardProps = {
  item: MenuItem;
  category: string;
};

export function ProductCard({ item, category }: ProductCardProps) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-linen">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="text-2xl">{item.name}</h3>
        <p className="text-lg tabular-nums">${item.price.toFixed(2)}</p>
      </div>
      <p className="mb-3 mt-1.5 text-ink/75">{item.description}</p>
      <div className="mt-auto flex items-center justify-between gap-4 border-t border-ink/15 pt-1.5">
        <AddToCartButton
          variant="text"
          item={{ id: item.id, name: item.name, price: item.price, category, image: item.image }}
        />
        <span className="text-[15px] text-ink/70 first-letter:uppercase">{item.tags[0]}</span>
      </div>
    </article>
  );
}
