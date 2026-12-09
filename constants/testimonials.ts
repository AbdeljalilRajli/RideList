export interface TestimonialItem {
  name: string;
  /** Where the customer is from */
  origin: string;
  /** Short description of the trip, shown under the name */
  trip: string;
  image: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Emanuel B.",
    origin: "Lyon, France",
    trip: "Toyota Corolla · CMN airport pick-up",
    image: "/about/testimonial-emanuel.webp",
    rating: 5,
    text: "I sent the request the night before my flight and had a WhatsApp confirmation within the hour. The car was waiting at arrivals, and the price was exactly what the site showed.",
  },
  {
    name: "Sophia V.",
    origin: "Casablanca",
    trip: "Honda CR-V · 6 days, Casablanca to Marrakech",
    image: "/about/testimonial-sophia.webp",
    rating: 5,
    text: "We needed an SUV for a family trip south. I changed the return date once on WhatsApp and it was sorted in minutes. Dropping the car in Marrakech saved us a day of driving back.",
  },
  {
    name: "Marcus R.",
    origin: "Manchester, UK",
    trip: "Hyundai Elantra · Hotel delivery",
    image: "/about/testimonial-marcus.webp",
    rating: 4,
    text: "No card online and nothing to pay until pick-up, which made booking from abroad easy. They brought the car to my hotel. Paperwork took ten minutes, deposit came back the day I returned it.",
  },
];
