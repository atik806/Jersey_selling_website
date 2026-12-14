/**
 * Store-wide settings. Change brand, money, and delivery rules here
 * instead of editing components.
 */
export const siteConfig = {
  name: "KITLINE",
  tagline: "Jerseys for every game",
  description: "Football, cricket, basketball, baseball, hockey, esports, retro and custom jerseys, delivered across Bangladesh.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en-BD",
  currency: "BDT",
  country: "Bangladesh",
  contact: {
    email: "hello@kitline.example",
    phone: "+880 1700-000000",
    hours: "Sat–Thu, 10am–8pm",
    address: "House 12, Road 7, Dhanmondi, Dhaka 1205",
  },
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
  },
  /** When true, a dismissible banner explains that orders and payments are simulated. */
  demoMode: true,
} as const;

export const commerceConfig = {
  /** Delivery fees in whole taka. */
  delivery: {
    insideDhaka: 70,
    outsideDhaka: 130,
    freeOver: 5000,
    estimate: { insideDhaka: "1–2 days", outsideDhaka: "2–4 days" },
  },
  customization: {
    price: 350,
    nameMaxLength: 12,
    numberMin: 0,
    numberMax: 99,
    /** Letters, spaces, dots, apostrophes and hyphens. */
    namePattern: /^[A-Za-z .'-]*$/,
    productionDays: 2,
  },
  returnWindowDays: 7,
  lowStockThreshold: 3,
  maxQuantityPerLine: 10,
  promoCodes: {
    WELCOME10: { type: "percent", value: 10, label: "10% off your order" },
    KIT200: { type: "fixed", value: 200, label: "৳200 off orders over ৳3,000", minSubtotal: 3000 },
    FREESHIP: { type: "shipping", value: 0, label: "Free delivery" },
  },
  paymentMethods: [
    { id: "cod", label: "Cash on delivery", description: "Pay in cash when your order arrives." },
    { id: "bkash", label: "bKash", description: "Pay from your bKash wallet." },
    { id: "nagad", label: "Nagad", description: "Pay from your Nagad wallet." },
    { id: "card", label: "Debit / credit card", description: "Visa, Mastercard and Amex." },
  ],
} as const;

export type PaymentMethodId = (typeof commerceConfig.paymentMethods)[number]["id"];
export type PromoCode = keyof typeof commerceConfig.promoCodes;
