import { bakery } from "@/lib/bakery";
import { Cutout } from "@/components/ui/Cutout";

export function VisitCallout() {
  return (
    <section className="relative overflow-hidden bg-green text-white">
      <div className="wrap pb-14 pt-10 sm:pb-20">
        <h2 className="poster whitespace-nowrap text-[23.5vw] !leading-[0.86] text-yellow">Come hungry</h2>
        <div className="relative z-10 mt-6 max-w-[560px] lg:mt-10">
          <p className="text-xl leading-normal sm:text-2xl sm:leading-normal">
            Find us at {bakery.address} in Willowbrook. Order ahead for a quick pickup, or stay for a latte and a slow
            morning with friends.
          </p>
          <dl className="mt-7 text-xl font-bold sm:text-2xl">
            {bakery.hours.map((slot) => (
              <div key={slot.days} className="flex flex-wrap justify-between gap-x-6 border-t-2 border-white py-3">
                <dt>{slot.days}</dt>
                <dd>{slot.time.replaceAll(":00", "")}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={bakery.mapsHref} target="_blank" rel="noreferrer" className="btn-pink">
              Get directions
            </a>
            <a href={bakery.phoneHref} className="btn-coal">
              Call {bakery.phone}
            </a>
          </div>
        </div>
        <Cutout
          name="loaf"
          sizes="(min-width: 1024px) 56vw, 110vw"
          className="-mb-40 ml-[8%] mt-6 w-[105%] max-w-none lg:absolute lg:-bottom-[9vw] lg:-right-[6vw] lg:m-0 lg:w-[55vw]"
        />
      </div>
    </section>
  );
}
