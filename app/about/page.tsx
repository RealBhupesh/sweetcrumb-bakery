import Image from "next/image";
import { PlusIcon } from "@heroicons/react/24/solid";
import { photo } from "@/lib/images";
import { PageHero } from "@/components/sections/PageHero";
import { teamMembers } from "@/data/team";
import { faqs } from "@/data/faqs";

const values = [
  {
    title: "Handcrafted daily",
    description:
      "We laminate pastries, whip curds, and proof breads in small batches so everything is fresh and full of heart."
  },
  {
    title: "Sustainably sourced",
    description:
      "From regenerative grain farmers to fair-trade chocolate makers, we partner with producers who care for the land."
  },
  {
    title: "Community first",
    description:
      "We donate surplus bakes nightly and host monthly baking classes for teens in Willowbrook."
  }
];

const milestones = [
  {
    year: "2016",
    title: "Our farmers market beginnings",
    description: "Amara sold her first 60 loaves at the Willowbrook Saturday market — they sold out in 45 minutes."
  },
  {
    year: "2019",
    title: "The bakery doors open",
    description: "SweetCrumb’s flagship location welcomed neighbors with the scent of cinnamon sugar cruffins."
  },
  {
    year: "2022",
    title: "Sustainability pledge",
    description: "Installed energy-efficient ovens and launched a packaging take-back program."
  },
  {
    year: "2024",
    title: "Custom cake studio",
    description: "Expanded with a design studio where Priya brings your celebration dreams to life."
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Our story is baked into every layer"
        description="SweetCrumb Bakery is a women-led, community-driven space where buttery layers, warm smiles, and sustainable sourcing come together."
        image={photo("1534432182912-63863115e106", 1000)}
        imageAlt="Bakery counter piled with cakes and buns"
      />

      <section className="wrap grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h2 className="h-section">From pop-up tents to a beloved neighborhood bakery</h2>
          <div className="mt-6 max-w-[62ch] space-y-5 text-lg text-ink/85">
            <p>
              SweetCrumb began as Amara’s weekend passion project. After training in Paris and New York, she returned
              home determined to bake with local ingredients, no shortcuts, and genuine hospitality. Each day, our team
              rises before dawn to shape dough, whip creams, and craft flavors that feel both nostalgic and new.
            </p>
            <p>
              Today, we operate a cozy bakery, a coffee bar, and a custom cake studio under one roof. Our menu changes
              with the seasons, featuring produce from 12 nearby farms and millers we know by name. Every SweetCrumb
              employee receives paid culinary education and participates in monthly volunteer shifts with the
              Willowbrook Food Pantry.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sugar">
          <Image
            src={photo("1568254183919-78a4f43a2877")}
            alt="Glass pastry case filled with fresh bakes"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 560px, 100vw"
          />
        </div>
      </section>

      <section aria-label="What we care about" className="bg-awning text-white">
        <div className="scallop text-page" />
        <div className="wrap grid gap-10 pb-14 pt-12 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title}>
              <h3 className="text-3xl">{value.title}</h3>
              <p className="mt-3 text-lg">{value.description}</p>
            </div>
          ))}
        </div>
        <div className="bg-page">
          <div className="scallop text-awning" />
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="h-section">Meet the makers</h2>
          <p className="mt-3 text-lg text-ink/80">
            Our crew is a blend of pastry pros, coffee nerds, and bread whisperers. Together, we keep a workplace that
            smells like vanilla and feels like family.
          </p>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {teamMembers.map((member) => (
            <article key={member.id}>
              <div className="cookie relative mx-auto aspect-square w-full max-w-[340px] bg-sugar">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 340px"
                />
              </div>
              <h3 className="mt-6 text-3xl">{member.name}</h3>
              <p className="mt-1 font-bold text-cherry">{member.role}</p>
              <p className="mt-3 text-ink/85">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-custard">
        <div className="scallop text-page" />
        <div className="wrap pb-16 pt-14 sm:pb-20 sm:pt-20">
          <h2 className="h-section">How we got here</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((milestone) => (
              <li key={milestone.year} className="border-t-4 border-cherry pt-5">
                <p className="font-display text-5xl leading-none text-cherry">{milestone.year}</p>
                <h3 className="mt-4 text-2xl">{milestone.title}</h3>
                <p className="mt-2 text-ink/85">{milestone.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-page">
          <div className="scallop text-custard" />
        </div>
      </section>

      <section className="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="h-section">Baking responsibly, from field to oven</h2>
          <p className="mt-5 text-lg text-ink/85">
            We operate on renewable energy, compost all organic waste, and use reusable or recyclable packaging. Our
            coffee program features direct-trade beans roasted in small batches, and we offset delivery emissions
            through local tree-planting partners.
          </p>
          <ul className="mt-7 border-t-2 border-ink/10 font-bold">
            <li className="border-b-2 border-ink/10 py-3.5">
              Partnered with Willowbrook Compost Collective for daily pickup.
            </li>
            <li className="border-b-2 border-ink/10 py-3.5">
              All milks sourced from family-owned dairies within 120 miles.
            </li>
            <li className="border-b-2 border-ink/10 py-3.5">
              Seasonal menus reduce food waste and highlight local harvests.
            </li>
          </ul>
        </div>
        <div>
          <h2 className="h-section">Good questions</h2>
          <div className="mt-5 space-y-3">
            {faqs.map((faq, index) => (
              <details key={faq.question} open={index === 0} className="group rounded-3xl bg-sugar px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <PlusIcon className="h-6 w-6 flex-none transition group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="pb-6 text-ink/85">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
