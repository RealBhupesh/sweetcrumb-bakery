import Link from "next/link";
import Image from "next/image";
import { bakery } from "@/lib/bakery";
import { photo } from "@/lib/images";

export function Hero() {
  return (
    <section className="bg-espresso text-milk">
      <div className="relative flex min-h-[min(82svh,820px)] items-end overflow-hidden lg:items-center">
        <div className="absolute inset-x-0 top-0 h-[25rem] overflow-hidden sm:h-[32rem] lg:h-full">
          <Image
            src={photo("1555507036-ab1f4038808a", 2400)}
            alt="Icing sugar falling over fresh croissants"
            fill
            priority
            className="settle object-cover object-[58%_50%]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/10 to-espresso/10 lg:bg-gradient-to-r lg:from-espresso/95 lg:via-espresso/60 lg:to-transparent" />
        </div>
        <div className="wrap rise relative pb-12 pt-[21rem] sm:pt-[28rem] lg:py-20">
          <h1 className="max-w-[13ch] text-[2.9rem] leading-[1.05] sm:text-7xl lg:text-[5.5rem]">
            Baked before sunrise, served all day
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg text-milk/85 sm:text-xl">
            Handmade pastries, naturally leavened bread and carefully made coffee, in the heart of Willowbrook.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/menu" className="btn-brass">
              View the menu
            </Link>
            <Link href="/contact" className="btn-ghost">
              Plan a visit
            </Link>
          </div>
        </div>
      </div>
      <dl className="wrap grid gap-5 border-t border-milk/15 py-7 sm:grid-cols-3 sm:gap-8">
        <div>
          <dt className="text-milk/70">Find us</dt>
          <dd className="mt-0.5 text-lg">{bakery.address}, Willowbrook</dd>
        </div>
        <div>
          <dt className="text-milk/70">Open daily</dt>
          <dd className="mt-0.5 text-lg">From 7 AM weekdays, 8 AM weekends</dd>
        </div>
        <div>
          <dt className="text-milk/70">In the oven today</dt>
          <dd className="mt-0.5 text-lg">Brown butter cardamom buns</dd>
        </div>
      </dl>
    </section>
  );
}
