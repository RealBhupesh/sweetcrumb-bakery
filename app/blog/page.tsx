import Image from "next/image";
import clsx from "clsx";
import { photo } from "@/lib/images";
import { PageHero } from "@/components/sections/PageHero";
import { blogPosts } from "@/data/blogPosts";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Fresh from the oven journal"
        description="Baking tips, behind-the-scenes stories, and seasonal specials from the SweetCrumb team."
        image={photo("1509365465985-25d11c17e812", 1000)}
        imageAlt="Cinnamon swirl buns scattered with pearl sugar"
      />

      <div className="wrap space-y-16 py-16 sm:space-y-24 sm:py-24">
        {blogPosts.map((post, index) => (
          <article key={post.slug} id={post.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div
              className={clsx(
                "relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sugar",
                index % 2 === 1 && "lg:order-2"
              )}
            >
              <Image
                src={post.image}
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 560px, 100vw"
              />
            </div>
            <div>
              <p className="font-bold text-cherry">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>, by {post.author}
              </p>
              <h2 className="h-section mt-3">{post.title}</h2>
              <p className="mt-4 text-xl leading-relaxed">{post.excerpt}</p>
              <p className="mt-4 max-w-[62ch] text-ink/80">{post.content}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-sugar px-4 py-1 text-[15px] font-bold first-letter:uppercase">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
