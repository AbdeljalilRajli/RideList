export interface TestimonialItem {
  name: string;
  company: string;
  role: string;
  image: string;
  text: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Emanuel Boyle",
    company: "Kuphal LLC",
    role: "Corporate Travel Manager",
    image: "/about/testimonial-emanuel.webp",
    text: "Booking with RideList was completely seamless from start to finish. The vehicle was pristine, fully detailed, and ready for pickup the second our plane touched down. Truly our go-to service for executive business travel.",
  },
  {
    name: "Sophia Vance",
    company: "Vance Studio",
    role: "Creative Director",
    image: "/about/testimonial-sophia.webp",
    text: "We booked a premium SUV for a week-long coastal production tour. Customer support was phenomenal when we needed to extend our dates, and the easy pickup saved us hours of counter wait time.",
  },
  {
    name: "Marcus Reynolds",
    company: "Apex Ventures",
    role: "Founder & Investor",
    image: "/about/testimonial-marcus.webp",
    text: "The transparent pricing with zero surprise surcharges is refreshing in the car rental industry. Premium fleet quality, spotless interior, and effortless return process. I recommend RideList to all my colleagues.",
  },
];
