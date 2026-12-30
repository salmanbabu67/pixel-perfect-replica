import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, enquirySchema } from "@/lib/enquiry";
import { extras, packageOptions, packagePrices } from "@/lib/venue";

const valid = {
  name: "Priya",
  phone: "98765 43210",
  eventType: "Birthday",
  date: "2027-02-14",
  guests: "80",
  package: "Social Luxe Plus (Veg)",
};

describe("package prices", () => {
  it("match the price list", () => {
    const p = (c: "social" | "corporate", d: "veg" | "nonveg") =>
      packagePrices[c][d].map((x) => [x.name, x.price]);
    expect(p("social", "veg")).toEqual([["Luxe", 700], ["Luxe Plus", 799], ["Luxe Signature", 899]]);
    expect(p("social", "nonveg")).toEqual([["Luxe", 899], ["Luxe Plus", 1199], ["Luxe Signature", 1399]]);
    expect(p("corporate", "veg")).toEqual([["Select", 950], ["Prime", 1100]]);
    expect(p("corporate", "nonveg")).toEqual([["Select", 1150], ["Prime", 1250]]);
    expect(extras).toEqual([{ name: "Hi-tea", price: 550 }, { name: "Breakfast", price: 750 }]);
  });

  it("offers every package in the enquiry form", () => {
    expect(packageOptions.map((o) => o.label)).toContain(valid.package);
    expect(packageOptions).toHaveLength(13);
  });
});

describe("enquiry form", () => {
  it("requires name, phone, event type, date and guest count", () => {
    for (const key of ["name", "phone", "eventType", "date", "guests"] as const) {
      expect(enquirySchema.safeParse({ ...valid, [key]: "" }).success).toBe(false);
    }
    expect(enquirySchema.safeParse({ ...valid, phone: "12345" }).success).toBe(false);
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("opens WhatsApp on 917397778026 with the details pre-filled", () => {
    const url = new URL(buildWhatsAppUrl(valid));
    expect(url.origin + url.pathname).toBe("https://wa.me/917397778026");
    const text = url.searchParams.get("text") ?? "";
    for (const part of ["Priya", "98765 43210", "Birthday", "14 February 2027", "Guests: 80", "Social Luxe Plus (Veg)"]) {
      expect(text).toContain(part);
    }
  });
});
