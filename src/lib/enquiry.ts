import { z } from "zod";
import { WHATSAPP_URL } from "./venue";

export const enquirySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .regex(/^\+?[0-9\s-]{10,16}$/, "Enter a valid phone number, e.g. 98765 43210")
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Enter a valid phone number, e.g. 98765 43210"),
  eventType: z.string().trim().min(1, "Please choose an event type").max(60),
  date: z
    .string()
    .min(1, "Please choose a date")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date"),
  guests: z
    .string()
    .trim()
    .min(1, "Please enter the number of guests")
    .regex(/^[1-9]\d{0,3}$/, "Enter a number of guests, e.g. 80"),
  package: z.string().trim().max(60),
});

export type Enquiry = z.infer<typeof enquirySchema>;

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

export function buildEnquiryMessage(e: Enquiry) {
  return [
    "Hello Luxe Line, I would like to enquire about an event.",
    "",
    `Name: ${e.name.trim()}`,
    `Phone: ${e.phone.trim()}`,
    `Event type: ${e.eventType}`,
    `Date: ${formatDate(e.date)}`,
    `Guests: ${e.guests.trim()}`,
    `Package: ${e.package || "Not sure yet"}`,
  ].join("\n");
}

export const buildWhatsAppUrl = (e: Enquiry) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(buildEnquiryMessage(e))}`;
