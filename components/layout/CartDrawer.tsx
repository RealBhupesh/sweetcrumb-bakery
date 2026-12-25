"use client";

import { Fragment, useMemo, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import Image from "next/image";
import { MinusIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import clsx from "clsx";
import { useCart } from "@/components/context/CartContext";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<string | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    fulfillment: "pickup",
    desiredDate: "",
    notes: ""
  });

  const tax = useMemo(() => subtotal * 0.07, [subtotal]);
  const total = subtotal + tax;

  const setField = (field: keyof typeof customer) => (event: { target: { value: string } }) =>
    setCustomer((prev) => ({ ...prev, [field]: event.target.value }));

  const handleCheckout = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsCheckingOut(true);
    setMessage(null);

    const nextErrors: string[] = [];
    if (customer.name.trim().length < 2) nextErrors.push("Please share your name.");
    if (!/^\S+@\S+\.\S+$/.test(customer.email)) nextErrors.push("Enter a valid email address.");
    if (customer.phone.trim().length < 7) nextErrors.push("Add a phone number so we can reach you.");
    if (!customer.desiredDate) nextErrors.push("Select your pickup or delivery date.");
    if (items.length === 0) nextErrors.push("Your cart is empty.");

    if (nextErrors.length > 0) {
      setErrors(nextErrors);
      setIsCheckingOut(false);
      return;
    }

    setErrors([]);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, customer })
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: "Unable to start checkout." }));
        throw new Error(error.message ?? "Unable to start checkout.");
      }

      const { checkoutUrl, orderId } = await response.json();
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        // No online payment configured: the order is saved and the bakery follows up.
        clearCart();
        setPlacedOrder(orderId ?? "received");
      }
    } catch (error) {
      console.error(error);
      setMessage(
        error instanceof Error
          ? error.message
          : "We couldn't connect to the payment gateway. Please call us to complete your order."
      );
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <Transition.Root show={open} as={Fragment} afterLeave={() => setPlacedOrder(null)}>
      <Dialog className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="transition-opacity duration-300 ease-out"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-200 ease-in"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-jam/60" />
        </Transition.Child>

        <div className="fixed inset-y-0 right-0 flex w-full max-w-md">
          <Transition.Child
            as={Fragment}
            enter="transition duration-300 ease-out"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition duration-200 ease-in"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="flex w-full flex-col bg-page text-ink">
              <div className="flex flex-none items-center justify-between bg-sugar px-6 py-4">
                <Dialog.Title className="text-3xl">Your cart</Dialog.Title>
                <button
                  type="button"
                  className="grid h-12 w-12 place-items-center rounded-full transition hover:bg-page"
                  onClick={onClose}
                  aria-label="Close cart"
                >
                  <XMarkIcon className="h-7 w-7" aria-hidden="true" />
                </button>
              </div>
              <div className="scallop relative z-10 flex-none text-sugar" />

              {items.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 pb-16 text-center" role="status">
                  <h3 className="text-3xl">{placedOrder ? "We’ve got your order" : "Nothing in here yet"}</h3>
                  <p className="text-ink/80">
                    {placedOrder
                      ? "Our team will be in touch shortly to confirm the details and payment."
                      : "The ovens have been busy. Pick a favorite and it will show up here."}
                  </p>
                  {placedOrder && placedOrder !== "received" && (
                    <p className="note-ok break-all">
                      Order number: <strong>{placedOrder}</strong>
                    </p>
                  )}
                  <Link href="/menu" onClick={onClose} className="btn-primary mt-2">
                    Browse the menu
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleCheckout} noValidate className="flex min-h-0 flex-1 flex-col">
                  <div className="-mt-5 flex-1 overflow-y-auto px-6 pb-8 pt-9">
                    <ul className="space-y-5">
                      {items.map((item) => (
                        <li key={item.id} className="flex gap-4">
                          <div className="relative h-24 w-24 flex-none overflow-hidden rounded-2xl bg-sugar">
                            <Image src={item.image} alt="" fill className="object-cover" sizes="96px" />
                          </div>
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-3">
                              <p className="font-bold leading-snug">{item.name}</p>
                              <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center rounded-full border-2 border-ink/15">
                                <button
                                  type="button"
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="grid h-11 w-11 place-items-center rounded-full hover:bg-sugar"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                  <MinusIcon className="h-4 w-4" aria-hidden="true" />
                                </button>
                                <span className="min-w-6 text-center font-bold">{item.quantity}</span>
                                <button
                                  type="button"
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="grid h-11 w-11 place-items-center rounded-full hover:bg-sugar"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                  <PlusIcon className="h-4 w-4" aria-hidden="true" />
                                </button>
                              </div>
                              <button
                                type="button"
                                className="link min-h-[44px] text-[15px]"
                                aria-label={`Remove ${item.name}`}
                                onClick={() => removeItem(item.id)}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="link mt-3 min-h-[44px] text-[15px]"
                      onClick={() => {
                        clearCart();
                        setMessage(null);
                        setErrors([]);
                      }}
                    >
                      Clear cart
                    </button>

                    <h3 className="mb-4 mt-6 text-2xl">Your details</h3>
                    <div className="grid gap-4">
                      <label className="label">
                        Name
                        <input
                          type="text"
                          autoComplete="name"
                          value={customer.name}
                          onChange={setField("name")}
                          className="field"
                        />
                      </label>
                      <label className="label">
                        Email
                        <input
                          type="email"
                          autoComplete="email"
                          value={customer.email}
                          onChange={setField("email")}
                          className="field"
                        />
                      </label>
                      <label className="label">
                        Phone
                        <input
                          type="tel"
                          autoComplete="tel"
                          value={customer.phone}
                          onChange={setField("phone")}
                          className="field"
                        />
                      </label>
                      <fieldset>
                        <legend className="label mb-1.5">Pickup or delivery</legend>
                        <div className="grid grid-cols-2 gap-2">
                          {["pickup", "delivery"].map((option) => (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={customer.fulfillment === option}
                              onClick={() => setCustomer((prev) => ({ ...prev, fulfillment: option }))}
                              className={clsx(
                                "chip justify-center capitalize",
                                customer.fulfillment === option && "chip-on"
                              )}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                      <label className="label">
                        Preferred date
                        <input
                          type="date"
                          value={customer.desiredDate}
                          onChange={setField("desiredDate")}
                          className="field"
                        />
                      </label>
                      <label className="label">
                        Notes
                        <textarea
                          value={customer.notes}
                          onChange={setField("notes")}
                          rows={3}
                          className="field"
                          placeholder="Allergies, delivery address, or special requests"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="flex-none border-t-2 border-ink/10 px-6 py-5">
                    {(errors.length > 0 || message) && (
                      <div className="note-error mb-4 text-[15px]" role="alert">
                        {message ?? (
                          <ul>
                            {errors.map((error) => (
                              <li key={error}>{error}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                    <p className="flex justify-between text-[15px] text-ink/80">
                      <span>Subtotal ${subtotal.toFixed(2)}</span>
                      <span>Estimated tax ${tax.toFixed(2)}</span>
                    </p>
                    <p className="mb-4 mt-1 flex justify-between font-display text-2xl">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </p>
                    <button type="submit" className="btn-primary w-full" disabled={isCheckingOut}>
                      {isCheckingOut ? "Placing your order…" : "Check out"}
                    </button>
                  </div>
                </form>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
