import Image from "next/image";
import clsx from "clsx";
import { PageHero } from "@/components/sections/PageHero";
import { blogPosts } from "@/data/blogPosts";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Journal"
        description="Baking tips, behind-the-scenes stories, and seasonal specials from the SweetCrumb team."
        cutout="roll"
        ink="pink"
      />

      <div className="wrap space-y-16 py-16 sm:space-y-24 sm:py-24">
        {blogPosts.map((post, index) => (
          <article key={post.slug} id={post.slug} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div
              className={clsx(
                "relative aspect-[4/5] overflow-hidden bg-oat",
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
              <p className="text-xl text-brand">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>, by {post.author}
              </p>
              <h2 className="mt-3 text-[clamp(2.25rem,4.2vw,4rem)] !leading-[1.04]">{post.title}</h2>
              <p className="mt-5 text-xl leading-normal sm:text-2xl sm:leading-normal">{post.excerpt}</p>
              <p className="mt-5 max-w-[62ch]">{post.content}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li key={tag} className="bg-oat px-4 py-1 text-base font-medium first-letter:uppercase">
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
