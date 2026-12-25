"use client";

import { useState } from "react";
import { bakery } from "@/lib/bakery";
import { photo } from "@/lib/images";
import { PageHero } from "@/components/sections/PageHero";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("idle");
    setIsSubmitting(true);

    try {
      const formData = Object.fromEntries(new FormData(form).entries());
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Unable to submit");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        title="Come by and say hello"
        description="We’re in the heart of Willowbrook with cozy seating, friendly baristas, and the scent of warm bread welcoming you inside."
        image={photo("1541167760496-1628856ab772", 1000)}
        imageAlt="Barista pouring latte art into a white cup"
      />

      <section className="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="h-section">Find us</h2>
          <address className="mt-4 text-lg not-italic text-ink/85">
            {bakery.address}, {bakery.city}
            <br />
            <a className="link inline-block py-1.5" href={bakery.phoneHref}>
              {bakery.phone}
            </a>
            <br />
            <a className="link inline-block break-all py-1.5" href={`mailto:${bakery.email}`}>
              {bakery.email}
            </a>
          </address>

          <h3 className="mt-8 text-2xl">Opening hours</h3>
          <dl className="mt-3 border-t-2 border-ink/10">
            {bakery.hours.map((slot) => (
              <div key={slot.days} className="flex flex-wrap justify-between gap-x-6 border-b-2 border-ink/10 py-3">
                <dt className="font-bold">{slot.days}</dt>
                <dd>{slot.time}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 overflow-hidden rounded-[2rem] bg-sugar">
            <iframe
              title="Map showing SweetCrumb Bakery"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.692095958541!2d-73.99260181116742!3d40.73061047129022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQzJzUwLjIiTiA3M8KwNTknMjEuNCJX!5e0!3m2!1sen!2sus!4v1635708492432!5m2!1sen!2sus"
              width="100%"
              height="320"
              loading="lazy"
              allowFullScreen
              className="block border-0"
            />
          </div>
          <a href={bakery.mapsHref} target="_blank" rel="noreferrer" className="btn-outline mt-5">
            Get directions
          </a>
        </div>

        <form onSubmit={handleSubmit} className="grid content-start gap-5 self-start rounded-[2rem] bg-sugar p-6 sm:p-10">
          <div>
            <h2 className="text-3xl sm:text-4xl">Send us a message</h2>
            <p className="mt-3 text-ink/85">
              Catering, allergies, jobs, or just to say hello. We’ll reply within one business day.
            </p>
          </div>
          <label className="label">
            Name
            <input type="text" name="name" autoComplete="name" required minLength={2} className="field" />
          </label>
          <label className="label">
            Email
            <input type="email" name="email" autoComplete="email" required className="field" />
          </label>
          <label className="label">
            Phone (optional)
            <input type="tel" name="phone" autoComplete="tel" className="field" />
          </label>
          <label className="label">
            How can we help?
            <textarea name="message" rows={5} required minLength={10} className="field" />
          </label>

          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? "Sending…" : "Send message"}
          </button>

          <div role="status">
            {status === "success" && <p className="note-ok">Thank you! We’ll be in touch shortly.</p>}
            {status === "error" && (
              <p className="note-error">
                We couldn’t send your message. Please try again or call us at {bakery.phone}.
              </p>
            )}
          </div>
        </form>
      </section>
    </>
  );
}
