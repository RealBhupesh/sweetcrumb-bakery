/** Food photographs cut out of their backgrounds, stored in public/cutouts. */
export const cutouts = {
  croissant: { src: "/cutouts/croissant.webp", width: 1790, height: 674, alt: "Two flaky croissants" },
  danish: { src: "/cutouts/danish.webp", width: 1300, height: 1289, alt: "Berry danish" },
  fudge: { src: "/cutouts/fudge.webp", width: 1110, height: 977, alt: "Chocolate drip cake with piped swirls" },
  latte: { src: "/cutouts/latte.webp", width: 975, height: 1009, alt: "Milk pouring into a latte" },
  loaf: { src: "/cutouts/loaf.webp", width: 1307, height: 991, alt: "Round sourdough loaf" },
  roll: { src: "/cutouts/rolls.webp", width: 962, height: 939, alt: "Cinnamon swirl with pearl sugar" },
  slice: { src: "/cutouts/slice.webp", width: 1200, height: 1533, alt: "Slice of raspberry layer cake" },
  tart: { src: "/cutouts/tart.webp", width: 1300, height: 1311, alt: "Fruit tart with golden pastry" }
} as const;

export type CutoutName = keyof typeof cutouts;
