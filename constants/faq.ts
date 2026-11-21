export interface FAQItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    question: "How does booking work?",
    answer:
      "Choose a car and dates, send a booking request, and you get a reference code. The agency confirms it with you on WhatsApp.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. You can book as a guest and track your request with the reference code. An account lets you see your bookings in a dashboard.",
  },
  {
    question: "How do I pay?",
    answer:
      "Payment is made at pickup. No online payment is taken when you send a request.",
  },
  {
    question: "What should I bring at pickup?",
    answer:
      "A valid driving licence and an ID or passport. The agency confirms any other requirements when handing over the car.",
  },
  {
    question: "Can I cancel or change a booking?",
    answer:
      "Contact us to cancel or change a booking. With an account, you can cancel a pending request from your dashboard.",
  },
  {
    question: "What about the deposit?",
    answer:
      "Each car page shows its security deposit. Deposit and insurance terms are explained at vehicle handover.",
  },
];
