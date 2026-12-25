import Image from "next/image";

type PageHeroProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function PageHero({ title, description, image, imageAlt }: PageHeroProps) {
  return (
    <section>
      <div className="wrap rise grid items-end gap-6 pb-10 pt-12 sm:pb-14 sm:pt-20 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <h1 className="text-[2.6rem] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="max-w-[52ch] text-lg text-ink/80 lg:pb-2">{description}</p>
      </div>
      <div className="relative h-[34vh] min-h-[260px] overflow-hidden bg-espresso sm:h-[46vh]">
        <Image src={image} alt={imageAlt} fill priority className="settle object-cover" sizes="100vw" />
      </div>
    </section>
  );
}
