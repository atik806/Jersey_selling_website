import { z } from "zod";
import { commerceConfig } from "@/lib/config";
import { DIVISIONS } from "@/lib/locations";
import { LETTERING_STYLES } from "@/lib/types";

const { customization } = commerceConfig;

/** Bangladeshi mobile numbers: 01 followed by an operator digit 3–9 and 8 more digits. Accepts +880 / 880 prefixes. */
export const BD_PHONE = /^(?:\+?880|0)1[3-9]\d{8}$/;

export function normalizePhone(value: string): string {
  return value.replace(/[\s-]/g, "");
}

const phone = z
  .string()
  .transform(normalizePhone)
  .pipe(z.string().regex(BD_PHONE, "Enter a valid Bangladeshi mobile number, e.g. 01712345678."));

export const customizationSchema = z.object({
  name: z
    .string()
    .trim()
    .max(customization.nameMaxLength, `Use ${customization.nameMaxLength} characters or fewer.`)
    .regex(customization.namePattern, "Use letters, spaces, dots, apostrophes or hyphens only.")
    .optional()
    .or(z.literal("")),
  number: z
    .string()
    .trim()
    .regex(/^\d{0,2}$/, `Use a number from ${customization.numberMin} to ${customization.numberMax}.`)
    .optional()
    .or(z.literal("")),
  style: z.enum(LETTERING_STYLES).optional(),
});

export const addressSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name."),
    phone,
    division: z.string().min(1, "Choose a division."),
    district: z.string().min(1, "Choose a district."),
    area: z.string().trim().min(2, "Enter your area or thana."),
    line1: z.string().trim().min(5, "Enter your house, road and block."),
  })
  .refine((value) => !value.division || (DIVISIONS[value.division] ?? []).includes(value.district), {
    message: "Choose a district in the selected division.",
    path: ["district"],
  });

export const checkoutSchema = z.object({
  email: z.email("Enter a valid email address."),
  address: addressSchema,
  notes: z.string().trim().max(300, "Keep delivery notes under 300 characters.").optional(),
  paymentMethod: z.enum(commerceConfig.paymentMethods.map((method) => method.id) as [string, ...string[]], {
    error: "Choose a payment method.",
  }),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.email("Enter a valid email address."),
  topic: z.string().min(1, "Choose a topic."),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)."),
});

export const newsletterSchema = z.object({ email: z.email("Enter a valid email address.") });

export const reviewSchema = z.object({
  rating: z.number().int().min(1, "Choose a star rating.").max(5),
  title: z.string().trim().min(3, "Add a short title."),
  body: z.string().trim().min(20, "Write at least 20 characters."),
  author: z.string().trim().min(2, "Enter your name."),
});

export const signInSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Passwords have at least 8 characters."),
});

export const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(2, "Enter your name."),
});

export const trackSchema = z.object({
  orderId: z.string().trim().min(4, "Enter your order number."),
  phone,
});

export type FieldErrors = Record<string, string>;

/** Flattens zod issues to { "address.phone": "message" } for form display. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const path = issue.path.join(".");
    if (!errors[path]) errors[path] = issue.message;
  }
  return errors;
}
