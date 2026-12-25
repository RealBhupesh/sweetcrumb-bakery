import { photo } from "@/lib/images";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
};

export const teamMembers: TeamMember[] = [
  {
    id: "team-amara",
    name: "Amara Collins",
    role: "Founder & Executive Pastry Chef",
    bio: "Trained in Paris and rooted in community, Amara brings 15 years of pastry artistry to every bite.",
    image: photo("1555507036-ab1f4038808a", 900),
    imageAlt: "Croissants being dusted with sugar"
  },
  {
    id: "team-leo",
    name: "Leo Rivera",
    role: "Head Baker",
    bio: "Leo mills his own flour blends and swears by slow fermentation to coax the best flavor from each loaf.",
    image: photo("1517686469429-8bdb88b9f907", 900),
    imageAlt: "Hands kneading dough"
  },
  {
    id: "team-priya",
    name: "Priya Kapoor",
    role: "Custom Cake Designer",
    bio: "Priya paints buttercream botanicals and handcrafts sugar florals inspired by your celebrations.",
    image: photo("1535141192574-5d4897c12636", 900),
    imageAlt: "Tiered white cake finished with fresh berries"
  }
];
