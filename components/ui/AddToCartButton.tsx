"use client";

import { useEffect, useState } from "react";
import { CheckIcon, PlusIcon } from "@heroicons/react/24/solid";
import clsx from "clsx";
import { useCart, type CartItem } from "@/components/context/CartContext";

type AddToCartButtonProps = {
  item: Omit<CartItem, "quantity">;
  className?: string;
};

export function AddToCartButton({ item, className }: AddToCartButtonProps) {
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
      className={clsx("btn-primary", className)}
      aria-label={addedAt ? `${item.name} added to cart` : `Add ${item.name} to cart`}
      onClick={() => {
        addItem(item);
        setAddedAt(Date.now());
      }}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      <span aria-live="polite">{addedAt ? "Added" : "Add to cart"}</span>
    </button>
  );
}
