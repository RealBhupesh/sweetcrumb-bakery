import Image from "next/image";
import { MenuItem } from "@/data/menu";
import { AddToCartButton } from "@/components/ui/AddToCartButton";

type ProductCardProps = {
  item: MenuItem;
  category: string;
};

export function ProductCard({ item, category }: ProductCardProps) {
  return (
    <article className="flex flex-col border-t-[6px] border-ink pt-3">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-[2.9rem] !leading-[0.88]">{item.name}</h3>
        <p className="poster flex-none text-[2.9rem] !leading-[0.88] text-brand">${item.price.toFixed(2)}</p>
      </div>
      <p className="mb-4 mt-2 max-w-[44ch] leading-snug">{item.description}</p>
      <div className="relative mt-auto aspect-[4/3] overflow-hidden bg-oat">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="mt-2 flex items-center justify-between gap-4">
        <AddToCartButton
          variant="text"
          item={{ id: item.id, name: item.name, price: item.price, category, image: item.image }}
        />
        <span className="first-letter:uppercase">{item.tags[0]}</span>
      </div>
    </article>
  );
}
