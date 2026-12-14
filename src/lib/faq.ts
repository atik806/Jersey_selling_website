import { commerceConfig } from "@/lib/config";

const { delivery, customization, returnWindowDays } = commerceConfig;

export const FAQ: { category: string; items: { q: string; a: string }[] }[] = [
  {
    category: "Orders & payment",
    items: [
      {
        q: "Which payment methods do you accept?",
        a: "Cash on delivery, bKash, Nagad, and Visa/Mastercard/Amex cards. Cash on delivery is available everywhere we deliver.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "You can change or cancel within 2 hours of ordering by contacting us. Personalised jerseys go into production quickly, so contact us as soon as possible.",
      },
      { q: "Do you offer promo codes?", a: "Yes — sign up to our newsletter for launch offers. Enter codes in your bag or at checkout." },
    ],
  },
  {
    category: "Delivery",
    items: [
      {
        q: "How long does delivery take?",
        a: `Inside Dhaka: ${delivery.estimate.insideDhaka}. Outside Dhaka: ${delivery.estimate.outsideDhaka}. Personalised jerseys need ${customization.productionDays} extra days for printing.`,
      },
      {
        q: "How much is delivery?",
        a: `৳${delivery.insideDhaka} inside Dhaka and ৳${delivery.outsideDhaka} elsewhere. Delivery is free on orders over ৳${delivery.freeOver.toLocaleString("en-IN")}.`,
      },
      { q: "How do I track my order?", a: "Use the Track order page with your order number and the mobile number you used at checkout." },
    ],
  },
  {
    category: "Returns & exchanges",
    items: [
      {
        q: "What is your return policy?",
        a: `Return unworn items with tags within ${returnWindowDays} days of delivery for a refund or exchange.`,
      },
      {
        q: "Can I return a personalised jersey?",
        a: "Personalised jerseys are made to order and can't be returned unless they arrive faulty or the print doesn't match your order.",
      },
      {
        q: "How do size exchanges work?",
        a: "Request an exchange from your account or by contacting us. We'll collect the original and deliver the new size — free for the first exchange.",
      },
    ],
  },
  {
    category: "Products & sizing",
    items: [
      {
        q: "Are your jerseys official team merchandise?",
        a: "No. KITLINE designs its own original jerseys inspired by sports culture. We don't sell licensed club or national-team merchandise.",
      },
      {
        q: "How do I choose my size?",
        a: "Each product has a size guide with chest and length measurements. Relaxed-fit and hockey styles are cut larger — check the chart for that product.",
      },
      {
        q: "How should I wash my jersey?",
        a: "Wash cold, inside out, and hang to dry. Don't iron directly on printed names, numbers or badges.",
      },
    ],
  },
];
