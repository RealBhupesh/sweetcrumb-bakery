"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, Transition } from "@headlessui/react";
import { Bars3Icon, ShoppingBagIcon, XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { useCart } from "@/components/context/CartContext";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navigation = [
  { name: "Menu", href: "/menu" },
  { name: "Custom orders", href: "/custom-orders" },
  { name: "Our story", href: "/about" },
  { name: "Gallery", href: "/gallery" },
  { name: "Journal", href: "/blog" },
  { name: "Visit us", href: "/contact" }
];

export function Navbar() {
  const pathname = usePathname();
  const { count, isOpen, setIsOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-page">
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link href="/" aria-label="SweetCrumb Bakery home" className="rounded-xl">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={clsx(
                "rounded-full px-4 py-2.5 font-bold transition hover:bg-sugar",
                pathname === item.href && "bg-sugar"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <button
            type="button"
            className="btn-primary !px-5"
            onClick={() => setIsOpen(true)}
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <ShoppingBagIcon className="h-6 w-6" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            {count > 0 && (
              <span className="grid h-6 min-w-6 place-items-center rounded-full bg-butter px-1.5 text-sm text-jam">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full transition hover:bg-sugar lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Bars3Icon className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
      </div>

      <Transition.Root show={menuOpen} as={Fragment}>
        <Dialog className="relative z-50 lg:hidden" onClose={setMenuOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition duration-300 ease-out"
            enterFrom="-translate-y-6 opacity-0"
            enterTo="translate-y-0 opacity-100"
            leave="transition duration-200 ease-in"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Panel className="fixed inset-0 flex flex-col overflow-y-auto bg-sugar text-ink">
              <div className="wrap flex h-[76px] flex-none items-center justify-between">
                <Logo />
                <button
                  type="button"
                  className="grid h-12 w-12 place-items-center rounded-full hover:bg-page"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <XMarkIcon className="h-7 w-7" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Main" className="wrap flex flex-1 flex-col justify-center gap-1 py-6">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={clsx(
                      "py-2 font-display text-[2.25rem] leading-tight hover:text-cherry",
                      pathname === item.href && "text-cherry"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              <div className="wrap flex items-center justify-between pb-8">
                <span className="font-bold">Change theme</span>
                <ThemeToggle />
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition.Root>

      <CartDrawer open={isOpen} onClose={() => setIsOpen(false)} />
    </header>
  );
}
