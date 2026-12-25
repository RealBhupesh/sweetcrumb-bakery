import Image from "next/image";
import { bakery } from "@/lib/bakery";
import { photo } from "@/lib/images";

export function VisitCallout() {
  return (
    <section className="wrap pb-20">
      <div className="grid overflow-hidden rounded-[2rem] bg-awning text-white lg:grid-cols-[1fr_1.1fr]">
        <div className="p-8 sm:p-12 lg:py-16">
          <h2 className="h-section">The oven’s on. Come on in.</h2>
          <p className="mt-4 text-lg">
            Find us at {bakery.address} in Willowbrook. Order ahead for a quick pickup, or stay for a latte and a lazy
            morning with friends.
          </p>
          <dl className="mt-7 space-y-2">
            {bakery.hours.map((slot) => (
              <div key={slot.days} className="flex flex-wrap justify-between gap-x-6 border-b border-white/30 pb-2">
                <dt className="font-bold">{slot.days}</dt>
                <dd>{slot.time}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={bakery.mapsHref} target="_blank" rel="noreferrer" className="btn-butter">
              Get directions
            </a>
            <a href={bakery.phoneHref} className="btn border-2 border-current hover:bg-white hover:text-jam">
              Call {bakery.phone}
            </a>
          </div>
        </div>
        <div className="relative min-h-[300px]">
          <Image
            src={photo("1534432182912-63863115e106", 1600)}
            alt="Bakery counter piled with cakes, buns and pastries"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 640px, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
