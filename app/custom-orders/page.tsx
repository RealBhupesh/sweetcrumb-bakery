"use client";

import { useState } from "react";
import Image from "next/image";
import { bakery } from "@/lib/bakery";
import { photo } from "@/lib/images";
import { PageHero } from "@/components/sections/PageHero";
import { galleryImages } from "@/data/gallery";

const occasions = [
  "Wedding",
  "Birthday",
  "Baby Shower",
  "Corporate Event",
  "Anniversary",
  "Other"
];

const flavors = [
  "Madagascar Vanilla Bean",
  "Dark Chocolate Truffle",
  "Salted Caramel Latte",
  "Lemon Elderflower",
  "Strawberry Shortcake",
  "Red Velvet Cocoa"
];

const steps = [
  { title: "Dream", description: "Share your celebration details, theme, and flavor cravings." },
  { title: "Design", description: "We send sketches, tasting options, and a detailed quote." },
  { title: "Delight", description: "Pick up at the bakery or schedule white-glove delivery and setup." }
];

const leadTimes = [
  { name: "Signature cakes", time: "5–7 days" },
  { name: "Tiered celebration cakes", time: "14 days" },
  { name: "Dessert tables", time: "21 days" }
];

const recentDesigns = galleryImages.filter((image) => image.category === "cakes").slice(-3);

export default function CustomOrdersPage() {
  const [status, setStatus] = useState<"idle" | "success" | "error" | "no-flavor">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // The API needs at least one flavor, which native validation can't enforce on a checkbox group.
    if (!formData.has("flavorPreferences")) {
      setStatus("no-flavor");
      return;
    }

    setStatus("idle");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/custom-orders", {
        method: "POST",
        body: formData
      });

      if (!response.ok) {
        throw new Error("Something went wrong");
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
        title="Custom cakes and dessert tables"
        description="Share your celebration dreams and our cake artists will craft a centerpiece with handcrafted sugar florals, bespoke flavors, and flawless finishes."
        image={photo("1535141192574-5d4897c12636", 1000)}
        imageAlt="Three-tier white cake covered in fresh berries"
      />

      <section className="wrap py-14 sm:py-20">
        <h2 className="h-section">How it works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="border-t-4 border-cherry pt-5">
              <h3 className="text-3xl">{step.title}</h3>
              <p className="mt-2 text-lg text-ink/85">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid gap-12 pb-20 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        <form onSubmit={handleSubmit} className="grid gap-7 self-start rounded-[2rem] bg-sugar p-6 sm:p-10">
          <div>
            <h2 className="text-3xl sm:text-4xl">Tell us about your event</h2>
            <p className="mt-3 text-ink/85">
              Please get in touch at least two weeks ahead. We respond within 48 hours with a design proposal and quote.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="label">
              Name
              <input name="name" type="text" autoComplete="name" required minLength={2} className="field" />
            </label>
            <label className="label">
              Email
              <input name="email" type="email" autoComplete="email" required className="field" />
            </label>
            <label className="label">
              Phone (optional)
              <input name="phone" type="tel" autoComplete="tel" className="field" />
            </label>
            <label className="label">
              Occasion
              <select name="occasion" required className="field">
                {occasions.map((occasion) => (
                  <option key={occasion}>{occasion}</option>
                ))}
              </select>
            </label>
            <label className="label">
              Event date
              <input name="eventDate" type="date" required className="field" />
            </label>
            <label className="label">
              Number of servings
              <input name="servings" type="number" min={10} required className="field" placeholder="e.g. 75" />
            </label>
          </div>

          <fieldset>
            <legend className="label mb-2">Flavors you love (pick at least one)</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {flavors.map((flavor) => (
                <label
                  key={flavor}
                  className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-2xl border-2 border-transparent bg-page px-4 py-2.5 transition has-[:checked]:border-cherry"
                >
                  <input type="checkbox" name="flavorPreferences" value={flavor} className="check" />
                  {flavor}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="label">
            Design inspiration and notes
            <textarea
              name="notes"
              rows={4}
              className="field"
              placeholder="Your theme, colors, or must-have details"
            />
          </label>

          <label className="label">
            Reference image or PDF (optional)
            <input
              name="designReference"
              type="file"
              accept="image/*,application/pdf"
              className="field cursor-pointer border-dashed file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-cherry file:px-4 file:py-1.5 file:font-bold file:text-on-cherry"
            />
          </label>

          <div className="grid items-end gap-5 sm:grid-cols-2">
            <label className="label">
              Best way to reach you
              <select name="preferredContact" className="field" defaultValue="email">
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="text">Text</option>
              </select>
            </label>
            <label className="flex min-h-[48px] cursor-pointer items-center gap-3">
              <input type="checkbox" name="tastingRequested" className="check" />
              Book me a tasting (great for weddings)
            </label>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary">
            {isSubmitting ? "Sending your request…" : "Send my request"}
          </button>

          <div role="status">
            {status === "success" && (
              <p className="note-ok">Thank you! We’ll reach out within 48 hours to finalize the details.</p>
            )}
            {status === "no-flavor" && <p className="note-error">Please pick at least one flavor you love.</p>}
            {status === "error" && (
              <p className="note-error">
                We couldn’t send your request. Please try again or call us at {bakery.phone}.
              </p>
            )}
          </div>
        </form>

        <aside className="space-y-10">
          <div className="rounded-[2rem] bg-custard p-7 sm:p-8">
            <h2 className="text-3xl">Lead times</h2>
            <dl className="mt-4">
              {leadTimes.map((item) => (
                <div key={item.name} className="border-t-2 border-ink/15 py-3.5">
                  <dt>{item.name}</dt>
                  <dd className="font-display text-2xl leading-tight">{item.time}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t-2 border-ink/15 pt-4">
              Need it sooner? We hold a few rush slots each week. Call{" "}
              <a href={bakery.phoneHref} className="link">
                {bakery.phone}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-3xl">Recent designs</h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {recentDesigns.map((image, index) => (
                <div
                  key={image.id}
                  className={`relative overflow-hidden rounded-3xl bg-sugar ${index === 0 ? "col-span-2 aspect-[4/3]" : "aspect-[3/4]"}`}
                >
                  <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width: 1024px) 420px, 100vw" />
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
