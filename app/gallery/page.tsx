"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog } from "@headlessui/react";
import { photo } from "@/lib/images";
import clsx from "clsx";
import { PageHero } from "@/components/sections/PageHero";
import { galleryImages } from "@/data/gallery";

const filterOptions = [
  { id: "all", name: "All" },
  { id: "cakes", name: "Cakes" },
  { id: "pastries", name: "Pastries" },
  { id: "bread", name: "Breads" },
  { id: "people", name: "In the bakery" },
  { id: "ambience", name: "Atmosphere" }
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[number] | null>(null);

  const filteredImages = galleryImages.filter((image) => filter === "all" || image.category === filter);

  return (
    <>
      <PageHero
        title="A look inside SweetCrumb"
        description="Step into our warm, sunlit bakery where butter layers puff, bread cools on racks, and celebrations are crafted by hand."
        image={photo("1621303837174-89787a7d4729", 1000)}
        imageAlt="Pink drip cake with an ice cream cone on top"
      />

      <section className="wrap py-14 sm:py-20" aria-label="Photos">
        <div
          role="group"
          aria-label="Filter photos"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:-mx-8 sm:px-8"
        >
          {filterOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
              className={clsx("chip", filter === option.id && "chip-on")}
            >
              {option.name}
            </button>
          ))}
        </div>

        <div
          className={clsx(
            "mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4",
            filter === "all" && "grid-flow-dense"
          )}
        >
          {filteredImages.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedImage(image)}
              aria-label={`Enlarge photo: ${image.alt}`}
              className={clsx(
                "group relative overflow-hidden rounded-3xl bg-sugar",
                filter === "all" && index >= filteredImages.length - 2 ? "col-span-2 aspect-[2/1]" : "aspect-square",
                filter === "all" && (index === 0 || index === 7) && "col-span-2 row-span-2"
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(min-width: 1024px) 600px, 50vw"
              />
            </button>
          ))}
        </div>
      </section>

      <Dialog open={selectedImage !== null} onClose={() => setSelectedImage(null)} className="relative z-50">
        <div className="fixed inset-0 bg-jam/90" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          {selectedImage && (
            <Dialog.Panel className="w-full max-w-3xl overflow-hidden rounded-[2rem] bg-page text-ink">
              <div className="relative h-[70vh] bg-sugar">
                <Image src={selectedImage.src} alt={selectedImage.alt} fill className="object-cover" sizes="768px" />
              </div>
              <div className="flex items-center justify-between gap-4 p-5 sm:px-7">
                <Dialog.Title className="text-xl sm:text-2xl">{selectedImage.alt}</Dialog.Title>
                <button type="button" className="btn-primary flex-none" onClick={() => setSelectedImage(null)}>
                  Close
                </button>
              </div>
            </Dialog.Panel>
          )}
        </div>
      </Dialog>
    </>
  );
}
