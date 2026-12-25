import Link from "next/link";
import { Cutout } from "@/components/ui/Cutout";
import { bakery } from "@/lib/bakery";

const stories = [
  { href: "/custom-orders", title: "Let them have cake", text: "Tiers, sugar flowers and whole dessert tables" },
  { href: "/about", title: "60 loaves, 45 minutes", text: "The market stall that sold out and became a bakery" },
  { href: "/contact", title: "Open from seven", text: `${bakery.address}, Willowbrook` }
];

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
        sizes="(min-width: 1024px) 60vw, 125vw"
        className="settle relative z-10 -ml-[12vw] -mt-[9vw] w-[120vw] max-w-none lg:absolute lg:-right-[4vw] lg:top-[18.5vw] lg:m-0 lg:w-[57vw]"
      />

      <div className="wrap relative z-20 pb-10 pt-8 lg:flex lg:min-h-[19vw] lg:flex-col lg:justify-center lg:pb-12 lg:pt-6">
        <p className="rise text-[clamp(2.4rem,10vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.025em] lg:text-[4.1vw]">
          72 hours to make.
          <br />
          Five bites to eat.
        </p>
        <div>
          <Link href="/menu" className="btn-pink mt-7 w-full !px-9 !text-xl sm:w-auto">
            See the menu
          </Link>
        </div>
      </div>

      <ul className="wrap relative z-20 grid gap-x-10 pb-10 sm:grid-cols-3">
        {stories.map((story) => (
          <li key={story.href}>
            <Link href={story.href} className="group block border-t-2 border-white py-4">
              <span className="block text-2xl font-extrabold leading-tight group-hover:underline">{story.title}</span>
              <span className="mt-1 block">{story.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
