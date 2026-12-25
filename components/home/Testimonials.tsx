import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [lead, ...rest] = testimonials;

  return (
    <section className="bg-custard">
      <div className="scallop text-page" />
      <div className="wrap grid gap-12 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <h2 className="sr-only">What our neighbors say</h2>
        <figure>
          <blockquote className="font-display text-[2rem] leading-[1.18] sm:text-[2.9rem]">“{lead.message}”</blockquote>
          <figcaption className="mt-6 text-lg">
            <strong>{lead.name}</strong>, {lead.role}
          </figcaption>
        </figure>
        <div className="grid content-center gap-10">
          {rest.map((testimonial) => (
            <figure key={testimonial.id}>
              <blockquote className="text-xl leading-relaxed">“{testimonial.message}”</blockquote>
              <figcaption className="mt-3">
                <strong>{testimonial.name}</strong>, {testimonial.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="bg-page">
        <div className="scallop text-custard" />
      </div>
    </section>
  );
}
