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
      <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-sugar">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        />
        {item.tags[0] && (
          <span className="absolute left-4 top-4 rounded-full bg-butter px-3.5 py-1 text-sm font-bold text-jam first-letter:uppercase">
            {item.tags[0]}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-2xl">{item.name}</h3>
          <p className="font-display text-2xl leading-[1.08] text-cherry">${item.price.toFixed(2)}</p>
        </div>
        <p className="mb-5 mt-2 text-ink/80">{item.description}</p>
        <AddToCartButton
          className="mt-auto self-start"
          item={{ id: item.id, name: item.name, price: item.price, category, image: item.image }}
        />
      </div>
    </article>
  );
}
