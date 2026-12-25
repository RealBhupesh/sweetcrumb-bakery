import { testimonials } from "@/data/testimonials";
import { Cutout } from "@/components/ui/Cutout";

export function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="relative overflow-hidden bg-blue text-white">
      <h2 className="sr-only">What our neighbors say</h2>
      <div className="wrap grid items-end gap-10 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr]">
        <figure className="relative z-10 lg:pb-20">
          <blockquote className="text-[clamp(2.1rem,4.3vw,4.25rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-pink">
            “{lead.message}”
          </blockquote>
          <figcaption className="mt-5 text-xl">
            {lead.name}, {lead.role.toLowerCase()}
          </figcaption>
        </figure>
        <Cutout
          name="fudge"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mx-auto w-full max-w-[560px] lg:-mr-[6vw] lg:ml-0 lg:mb-[-3vw] lg:w-[42vw] lg:max-w-none"
        />
      </div>
      <div className="bg-coal">
        <div className="wrap relative z-10 grid gap-8 py-10 md:grid-cols-2 md:gap-16">
          {rest.map((testimonial) => (
            <figure key={testimonial.id}>
              <blockquote className="text-xl leading-normal">“{testimonial.message}”</blockquote>
              <figcaption className="mt-2 text-pink">
                {testimonial.name}, {testimonial.role.toLowerCase()}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
