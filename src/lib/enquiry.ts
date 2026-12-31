import { z } from "zod";
import { whatsappLink } from "./venue";

const nameSchema = z.string().trim().min(1, "Please enter your name").max(80, "Name is too long");
const phoneSchema = z
  .string()
  .trim()
  .min(1, "Please enter your phone number")
  .regex(/^\+?[0-9\s-]{10,16}$/, "Enter a valid phone number, e.g. 98765 43210")
  .refine((v) => v.replace(/\D/g, "").length >= 10, "Enter a valid phone number, e.g. 98765 43210");
const eventTypeSchema = z.string().trim().min(1, "Please choose an event type").max(60);
const dateSchema = z
  .string()
  .min(1, "Please choose a date")
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date");
const guestsSchema = z
  .string()
  .trim()
  .min(1, "Please enter the number of guests")
  .regex(/^[1-9]\d{0,3}$/, "Enter a number of guests, e.g. 80");
const packageSchema = z.string().trim().max(60);

export const enquirySchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  eventType: eventTypeSchema,
  date: dateSchema,
  guests: guestsSchema,
  package: packageSchema,
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;
export type EnquiryStep = 1 | 2 | 3;

const stepSchemas: Record<EnquiryStep, z.ZodTypeAny> = {
  1: enquirySchema.pick({ eventType: true, package: true }),
  2: enquirySchema.pick({ date: true, guests: true }),
  3: enquirySchema.pick({ name: true, phone: true }),
};

export function validateStep(step: EnquiryStep, values: Enquiry, today: string): EnquiryErrors {
  const result = stepSchemas[step].safeParse(values);
  const errors: EnquiryErrors = {};

  if (!result.success) {
    for (const issue of result.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string") {
        errors[field as EnquiryField] ??= issue.message;
      }
    }
  }

  if (step === 2 && today && values.date && !errors.date && values.date < today) {
    errors.date = "Please choose today or a future date";
  }

  return errors;
}

export function validateAll(values: Enquiry, today: string): EnquiryErrors {
  return ([1, 2, 3] as const).reduce<EnquiryErrors>(
    (all, step) => ({ ...all, ...validateStep(step, values, today) }),
    {},
  );
}

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
};

export function buildWhatsAppMessage(values: Enquiry) {
  return [
    "Hello Luxe Line, I would like to enquire about an event.",
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Event type: ${values.eventType}`,
    `Date: ${formatDate(values.date)}`,
    `Guests: ${values.guests.trim()}`,
    `Package: ${values.package || "Not sure yet"}`,
  ].join("\n");
}

export const buildWhatsAppUrl = (values: Enquiry) => whatsappLink(buildWhatsAppMessage(values));
