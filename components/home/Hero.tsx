import Link from "next/link";
import Image from "next/image";
import { photo } from "@/lib/images";

const facts = [
  { figure: "0", label: "preservatives, in anything we bake" },
  { figure: "12", label: "nearby farms supplying our kitchen" },
  { figure: "72 hrs", label: "to laminate every batch of croissants" }
];

export function Hero() {
  return (
    <>
      <section className="overflow-hidden bg-sugar">
        <div className="awning" />
        <div className="wrap grid items-center gap-10 pb-14 pt-8 lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:pb-16 lg:pt-6">
          <div className="rise relative z-10">
            <h1 className="text-[2.75rem] sm:text-6xl xl:text-[4.75rem]">
              Cakes, pastries and bread, baked with love in Willowbrook
            </h1>
            <p className="mt-6 max-w-[48ch] text-lg text-ink/85 sm:text-xl">
              Our ovens fire up before sunrise so you can have buttery-soft croissants, real sourdough, and
              celebration-worthy cakes, all made without preservatives.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/menu" className="btn-primary">
                Order from the menu
              </Link>
              <Link href="/custom-orders" className="btn-outline">
                Design a custom cake
              </Link>
            </div>
          </div>

          <div className="pop relative mx-auto aspect-square w-full max-w-[600px]">
            <div className="cookie absolute inset-0 bg-white">
              <Image
                src={photo("1562440499-64c9a111f713", 1600)}
                alt="Pink buttercream cake with white chocolate drip and macarons"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 600px, 92vw"
              />
            </div>
            <div className="cookie absolute -bottom-3 -left-1 grid aspect-square w-[42%] place-items-center bg-butter p-[7%] text-center text-jam sm:left-0 sm:w-[36%]">
              <p className="text-sm leading-tight sm:text-base sm:leading-snug">
                In the oven today
                <span className="mt-1 block font-display text-base leading-tight sm:text-[1.35rem]">
                  Cardamom buns
                </span>
                <span className="mt-1 block">from 8 AM</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="How we bake" className="bg-awning text-white">
        <div className="scallop text-sugar" />
        <dl className="wrap grid gap-6 py-10 sm:grid-cols-3 sm:gap-10">
          {facts.map((fact) => (
            <div key={fact.figure} className="flex items-center gap-4 sm:block lg:flex">
              <dt className="order-2 max-w-[24ch] [text-wrap:balance] leading-snug">{fact.label}</dt>
              <dd className="w-[10rem] flex-none whitespace-nowrap font-display text-5xl leading-none sm:mb-2 sm:w-auto">{fact.figure}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
