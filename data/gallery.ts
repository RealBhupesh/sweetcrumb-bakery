import { photo } from "@/lib/images";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: "cakes" | "pastries" | "bread" | "people" | "ambience";
};

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: photo("1511018556340-d16986a1c194"), alt: "The coffee bar and pastry counter", category: "ambience" },
  { id: "g2", src: photo("1530610476181-d83430b64dcd"), alt: "A morning pile of butter croissants", category: "pastries" },
  { id: "g3", src: photo("1568254183919-78a4f43a2877"), alt: "The pastry case, filled for the day", category: "ambience" },
  { id: "g4", src: photo("1608198093002-ad4e005484ec"), alt: "Loaves, rolls and baguettes", category: "bread" },
  { id: "g5", src: photo("1517686469429-8bdb88b9f907"), alt: "Kneading dough by hand", category: "people" },
  { id: "g6", src: photo("1495147466023-ac5c588e2e94"), alt: "Fruit tartlets with edible flowers", category: "pastries" },
  { id: "g7", src: photo("1535141192574-5d4897c12636"), alt: "Tiered cake with fresh berries", category: "cakes" },
  { id: "g8", src: photo("1517433670267-08bbd4be890f"), alt: "Bread shelves behind the counter", category: "ambience" },
  { id: "g9", src: photo("1541167760496-1628856ab772"), alt: "Pouring latte art", category: "people" },
  { id: "g10", src: photo("1625036811424-26f4dc5a5dde"), alt: "Wedding dessert table", category: "cakes" },
  { id: "g11", src: photo("1549931319-a545dcf3bc73"), alt: "Sliced country loaf", category: "bread" },
  { id: "g12", src: photo("1559620192-032c4bc4674e"), alt: "Blackberry cake with lilac", category: "cakes" }
];
