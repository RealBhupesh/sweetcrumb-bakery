import Link from "next/link";
import { Cutout } from "@/components/ui/Cutout";
import { bakery } from "@/lib/bakery";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-red text-white">
      <h1
        aria-label="SweetCrumb"
        className="poster pt-[0.08em] text-center text-[49vw] text-pink lg:whitespace-nowrap lg:text-[25.6vw]"
      >
        <span className="block lg:inline">Sweet</span>
        <span className="block lg:inline">Crumb</span>
      </h1>

      <Cutout
        name="croissant"
        priority
        sizes="(min-width: 1024px) 70vw, 125vw"
        className="settle relative z-10 -ml-[12vw] -mt-[15vw] w-[120vw] max-w-none lg:-mt-[8.5vw] lg:ml-[13vw] lg:w-[62vw]"
      />

      <div className="wrap relative z-20 grid gap-10 pb-10 pt-8 lg:-mt-[9vw] lg:grid-cols-[auto_1fr] lg:items-end lg:pt-0">
        <div className="rise">
          <p className="poster whitespace-nowrap text-[clamp(3.9rem,8.4vw,10rem)]">
            72 hours to make.
            <br />
            Five bites to eat.
          </p>
        </div>
        <ul className="rise text-xl lg:ml-auto lg:max-w-[15rem] xl:max-w-[19rem] lg:text-right">
          <li>
            <Link href="/custom-orders" className="group block py-2">
              <span className="poster block text-4xl group-hover:text-pink">Let them have cake</span>
              Tiers, sugar flowers and whole dessert tables
            </Link>
          </li>
          <li>
            <Link href="/about" className="group block py-2">
              <span className="poster block text-4xl group-hover:text-pink">60 loaves, 45 minutes</span>
              The market stall that sold out and became a bakery
            </Link>
          </li>
          <li>
            <Link href="/contact" className="group block py-2">
              <span className="poster block text-4xl group-hover:text-pink">Open from seven</span>
              {bakery.address}, Willowbrook
            </Link>
          </li>
        </ul>
      </div>
      <div className="wrap relative z-20 pb-10">
        <Link href="/menu" className="btn-pink w-full !text-4xl sm:w-auto sm:!px-10">
          See the menu
        </Link>
      </div>
    </section>
  );
}
