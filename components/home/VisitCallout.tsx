import Image from "next/image";
import { bakery } from "@/lib/bakery";
import { photo } from "@/lib/images";

export function VisitCallout() {
  return (
    <section className="grid bg-oat lg:grid-cols-2">
      <div className="relative min-h-[320px] sm:min-h-[460px] lg:order-2 lg:min-h-[640px]">
        <Image
          src={photo("1600093463592-8e36ae95ef56", 1800)}
          alt="Plant-filled café with wooden tables and a white-tiled bar"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:ml-auto lg:w-full lg:max-w-[640px] lg:py-20 lg:pr-20">
        <h2 className="h-section">Stay for a coffee</h2>
        <p className="mt-4 text-lg text-ink/80">
          Find us at {bakery.address} in Willowbrook. Order ahead for a quick pickup, or settle in for a latte and a slow
          morning with friends.
        </p>
        <dl className="mt-8">
          {bakery.hours.map((slot) => (
            <div key={slot.days} className="flex flex-wrap justify-between gap-x-6 border-t border-ink/20 py-3.5 last:border-b">
              <dt>{slot.days}</dt>
              <dd className="tabular-nums">{slot.time}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={bakery.mapsHref} target="_blank" rel="noreferrer" className="btn-primary">
            Get directions
          </a>
          <a href={bakery.phoneHref} className="btn-outline">
            Call {bakery.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
