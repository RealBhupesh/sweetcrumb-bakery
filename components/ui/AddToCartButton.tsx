"use client";

import { useEffect, useState } from "react";
import { CheckIcon, PlusIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import { useCart, type CartItem } from "@/components/context/CartContext";

type AddToCartButtonProps = {
  item: Omit<CartItem, "quantity">;
  className?: string;
  variant?: "solid" | "text";
  tone?: "theme" | "coal";
};

export function AddToCartButton({ item, className, variant = "solid", tone = "theme" }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [addedAt, setAddedAt] = useState(0);

  useEffect(() => {
    if (!addedAt) return;
    const timer = setTimeout(() => setAddedAt(0), 1600);
    return () => clearTimeout(timer);
  }, [addedAt]);

  const Icon = addedAt ? CheckIcon : PlusIcon;

  return (
    <button
      type="button"
      className={clsx(
        variant === "solid"
          ? tone === "coal"
            ? "btn-coal"
            : "btn-primary"
          : "inline-flex min-h-[44px] flex-none items-center gap-1.5 text-lg font-bold underline decoration-2 underline-offset-4 hover:text-brand",
        className
      )}
      aria-label={addedAt ? `${item.name} added to cart` : `Add ${item.name} to cart`}
      onClick={() => {
        addItem(item);
        setAddedAt(Date.now());
      }}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span aria-live="polite">{addedAt ? "Added" : variant === "solid" ? "Add to cart" : "Add"}</span>
    </button>
  );
}
