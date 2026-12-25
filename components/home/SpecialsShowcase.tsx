import { todaysSpecials } from "@/data/menu";
import { AddToCartButton } from "@/components/ui/AddToCartButton";
import { Cutout } from "@/components/ui/Cutout";

const [tart, latte] = todaysSpecials;

function Details({ special }: { special: (typeof todaysSpecials)[number] }) {
  return (
    <>
      <p className="max-w-[30ch] text-xl leading-snug">{special.description}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <p className="poster text-6xl">${special.price.toFixed(2)}</p>
        <AddToCartButton
          tone="coal"
          item={{
            id: special.id,
            name: special.title,
            price: special.price,
            category: "Today’s specials",
            image: special.image
          }}
        />
        <p>{special.available}</p>
      </div>
    </>
  );
}

export function SpecialsShowcase() {
  return (
    <section aria-labelledby="specials" className="grid text-coal lg:grid-cols-2">
      <h2 id="specials" className="sr-only">
        Today’s specials
      </h2>

      <article className="relative flex flex-col overflow-hidden bg-yellow sm:min-h-[720px] p-5 sm:p-8 lg:min-h-[56vw]">
        <h3 className="text-[clamp(5rem,20vw,9rem)] !leading-[0.82] lg:text-[10.4vw]">{tart.title}</h3>
        <Cutout
          name="tart"
          sizes="(min-width: 1024px) 34vw, 75vw"
          className="-mr-[21px] ml-auto w-[82%] max-w-none sm:absolute sm:-right-px sm:bottom-[8%] sm:mr-0 sm:w-[46%] lg:bottom-[4%] lg:w-[60%]"
        />
        <div className="relative mt-auto pt-5 sm:max-w-[42%] sm:pt-8">
          <Details special={tart} />
        </div>
      </article>

      <article className="relative flex flex-col overflow-hidden bg-pink sm:min-h-[720px] p-5 sm:p-8 lg:min-h-[56vw]">
        <Cutout
          name="latte"
          sizes="(min-width: 1024px) 34vw, 75vw"
          className="mx-auto -mt-5 w-[74%] sm:-mt-8 sm:w-[60%] lg:w-[64%]"
        />
        <div className="relative mt-auto">
          <h3 className="mb-5 mt-4 sm:-mt-[0.35em] text-[clamp(5rem,20vw,9rem)] !leading-[0.82] lg:text-[10.4vw]">
            {latte.title}
          </h3>
          <Details special={latte} />
        </div>
      </article>
    </section>
  );
}
