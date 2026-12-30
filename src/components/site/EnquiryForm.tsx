import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { buildWhatsAppUrl, enquirySchema } from "@/lib/enquiry";
import { eventTypes, formatPrice, packageOptions } from "@/lib/venue";

type Field = "name" | "phone" | "eventType" | "date" | "guests";
const fieldClass = "h-12 rounded-none border-input bg-card text-base";

export function EnquiryForm({
  pkg,
  onPkgChange,
}: {
  pkg: string;
  onPkgChange: (v: string) => void;
}) {
  const [values, setValues] = useState({ name: "", phone: "", eventType: "", date: "", guests: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setToday(d.toISOString().slice(0, 10));
  }, []);

  const set = (key: Field, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors(({ [key]: _removed, ...rest }) => rest);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = enquirySchema.safeParse({ ...values, package: pkg });
    if (!result.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as Field;
        next[key] ??= issue.message;
      }
      setErrors(next);
      setSentUrl(null);
      const first = Object.keys(next)[0];
      if (first) document.getElementById(`enq-${first}`)?.focus();
      return;
    }
    const url = buildWhatsAppUrl(result.data);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const error = (key: Field) =>
    errors[key] ? (
      <p id={`enq-${key}-error`} role="alert" className="text-sm font-medium text-destructive">
        {errors[key]}
      </p>
    ) : null;
  const aria = (key: Field) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `enq-${key}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Enquiry">
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="enq-name">Name</Label>
        <Input
          id="enq-name"
          autoComplete="name"
          maxLength={80}
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          className={fieldClass}
          {...aria("name")}
        />
        {error("name")}
      </div>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="enq-phone">Phone</Label>
        <Input
          id="enq-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={16}
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          className={fieldClass}
          {...aria("phone")}
        />
        {error("phone")}
      </div>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="enq-eventType">Event type</Label>
        <Select value={values.eventType} onValueChange={(v) => set("eventType", v)}>
          <SelectTrigger id="enq-eventType" className={fieldClass} {...aria("eventType")}>
            <SelectValue placeholder="Choose an event" />
          </SelectTrigger>
          <SelectContent>
            {eventTypes.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {error("eventType")}
      </div>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="enq-date">Date</Label>
        <Input
          id="enq-date"
          type="date"
          min={today || undefined}
          value={values.date}
          onChange={(e) => set("date", e.target.value)}
          className={fieldClass}
          {...aria("date")}
        />
        {error("date")}
      </div>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="enq-guests">Guest count</Label>
        <Input
          id="enq-guests"
          inputMode="numeric"
          maxLength={4}
          value={values.guests}
          onChange={(e) => set("guests", e.target.value.replace(/\D/g, ""))}
          className={fieldClass}
          {...aria("guests")}
        />
        {error("guests")}
      </div>
      <div className="grid min-w-0 gap-2">
        <Label htmlFor="enq-package">Package</Label>
        <Select value={pkg} onValueChange={onPkgChange}>
          <SelectTrigger id="enq-package" className={`${fieldClass} w-full min-w-0 [&>span]:truncate`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {packageOptions.map((o) => (
              <SelectItem key={o.label} value={o.label}>
                {o.label}
                {o.price ? ` · ${formatPrice(o.price)}` : ""}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" className="h-13 w-full rounded-none text-base font-semibold sm:w-auto sm:px-10">
          <MessageCircle className="size-5" />
          Send enquiry on WhatsApp
        </Button>
        {sentUrl && (
          <p className="mt-3 text-sm text-muted-foreground" role="status">
            WhatsApp should now be open with your details.{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline">
              Open it again
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
