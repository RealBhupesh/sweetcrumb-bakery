"use client";

import Link from "next/link";
import { useState } from "react";
import { bakery } from "@/lib/bakery";

const socials = [
  { name: "Instagram", href: bakery.instagram },
  { name: "Facebook", href: "https://facebook.com/sweetcrumbbakery" },
  { name: "Pinterest", href: "https://pinterest.com/sweetcrumbbakery" }
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");

    if (!email) {
      setStatus("error");
      return;
    }

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });

      if (!response.ok) {
        throw new Error("Unable to subscribe");
      }

      setEmail("");
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <footer className="bg-espresso text-milk">
      <div className="wrap grid gap-12 pb-10 pt-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="text-[2rem] sm:text-4xl">News from the kitchen</h2>
          <p className="mt-3 max-w-[46ch] text-milk/85">
            Get seasonal specials, baking tips, and early access to limited-edition treats.
          </p>
          <form onSubmit={handleSubmit} className="mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="min-h-[48px] w-full border-0 bg-white px-6 text-base text-espresso placeholder:text-espresso/60 focus:ring-4 focus:ring-brass"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setStatus("idle");
              }}
              required
            />
            <button type="submit" className="btn-brass flex-none">
              Subscribe
            </button>
          </form>
          <p className="mt-3 min-h-[1.5rem] font-medium text-brass" role="status">
            {status === "success" && "Thanks for joining our community!"}
            {status === "error" && "That didn’t go through. Please try again."}
          </p>
        </div>

        <div>
          <h3 className="text-2xl">Visit</h3>
          <p className="mt-3 text-milk/85">
            {bakery.address}
            <br />
            {bakery.city}
          </p>
          <dl className="mt-4 space-y-1.5 text-milk/85">
            {bakery.hours.map((slot) => (
              <div key={slot.days}>
                <dt className="font-medium text-milk">{slot.days}</dt>
                <dd>{slot.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="text-2xl">Say hello</h3>
          <ul className="mt-2 text-milk/85">
            <li>
              <a href={bakery.phoneHref} className="inline-block py-1.5 hover:text-brass">
                {bakery.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${bakery.email}`} className="inline-block break-all py-1.5 hover:text-brass">
                {bakery.email}
              </a>
            </li>
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noreferrer" className="inline-block py-1.5 hover:text-brass">
                  {social.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col justify-between gap-3 border-t border-milk/20 py-6 text-[15px] text-milk/80 sm:flex-row">
        <p>© {new Date().getFullYear()} SweetCrumb Bakery</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-brass">
            Privacy policy
          </Link>
          <Link href="/terms" className="hover:text-brass">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
