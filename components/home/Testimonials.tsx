import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="bg-moss text-milk">
      <div className="wrap py-20 sm:py-28">
        <h2 className="sr-only">What our neighbors say</h2>
        <figure className="max-w-[960px]">
          <blockquote className="font-display text-[1.9rem] leading-[1.25] sm:text-5xl sm:leading-[1.18]">
            “{lead.message}”
          </blockquote>
          <figcaption className="mt-6 text-lg text-brass">
            {lead.name}, {lead.role.toLowerCase()}
          </figcaption>
        </figure>
        <div className="mt-14 grid gap-10 border-t border-milk/20 pt-10 md:grid-cols-2 md:gap-16">
          {rest.map((testimonial) => (
            <figure key={testimonial.id}>
              <blockquote className="text-lg text-milk/90">“{testimonial.message}”</blockquote>
              <figcaption className="mt-3 text-brass">
                {testimonial.name}, {testimonial.role.toLowerCase()}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
