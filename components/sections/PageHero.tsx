import Image from "next/image";

type PageHeroProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function PageHero({ title, description, image, imageAlt }: PageHeroProps) {
  return (
    <>
      <section className="overflow-hidden bg-sugar">
        <div className="awning" />
        <div className="wrap grid items-center gap-8 pb-10 pt-8 md:grid-cols-[1.35fr_1fr] md:gap-14 md:pb-12">
          <div className="rise">
            <h1 className="text-[2.5rem] sm:text-6xl">{title}</h1>
            <p className="mt-5 max-w-[56ch] text-lg text-ink/85">{description}</p>
          </div>
          <div className="pop relative mx-auto aspect-square w-full max-w-[250px] md:max-w-[370px]">
            <div className="cookie absolute inset-0 bg-white">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 768px) 370px, 250px"
              />
            </div>
          </div>
        </div>
      </section>
      <div className="scallop text-sugar" />
    </>
  );
}
