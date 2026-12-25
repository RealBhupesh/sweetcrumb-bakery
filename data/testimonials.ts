export type Testimonial = {
  id: string;
  name: string;
  role: string;
  message: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Mia Thompson",
    role: "Event Planner",
    message:
      "Every cake from SweetCrumb feels like a love letter. They listen, they care, and they deliver the dreamiest desserts."
  },
  {
    id: "t2",
    name: "Carlos Ramirez",
    role: "Coffee Lover",
    message:
      "Their croissants are on par with Paris. Paired with the maple pecan latte, it's my daily morning ritual."
  },
  {
    id: "t3",
    name: "Lena Jacobs",
    role: "Bride-to-be",
    message:
      "Our custom wedding dessert table was a masterpiece. Guests were talking about the macarons for weeks!"
  }
];
