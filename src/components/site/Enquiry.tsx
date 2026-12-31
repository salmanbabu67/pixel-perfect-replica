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
import {
  buildWhatsAppUrl,
  validateAll,
  validateStep,
  type Enquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryStep,
} from "@/lib/enquiry";
import { eventTypes, formatPrice, NO_PACKAGE, packageOptions } from "@/lib/venue";
import { cn } from "@/lib/utils";

export type EnquiryPreset = { eventType: string; pkg: string; nonce: number };

const fieldClass = "h-12 rounded-none border-input bg-card text-base";
const fieldOrder: EnquiryField[] = ["eventType", "package", "date", "guests", "name", "phone"];
const stepTitles = ["Your event", "Date and guests", "Your details"] as const;
const emptyValues: Enquiry = {
  name: "",
  phone: "",
  eventType: "",
  date: "",
  guests: "",
  package: NO_PACKAGE,
};

export function Enquiry({ preset }: { preset: EnquiryPreset }) {
  const [step, setStep] = useState<EnquiryStep>(1);
  const [values, setValues] = useState<Enquiry>(emptyValues);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setToday(d.toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    if (preset.nonce === 0) return;
    setValues((current) => ({
      ...current,
      eventType: preset.eventType || current.eventType,
      package: preset.pkg || current.package,
    }));
    setStep(1);
    setErrors({});
    setSentUrl(null);
  }, [preset]);

  const set = (key: EnquiryField, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors(({ [key]: _removed, ...rest }) => rest);
    setSentUrl(null);
  };

  const focusFirst = (nextErrors: EnquiryErrors) => {
    const first = fieldOrder.find((field) => nextErrors[field]);
    if (first) {
      requestAnimationFrame(() => document.getElementById(`enq-${first}`)?.focus());
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const stepErrors = validateStep(step, values, today);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setSentUrl(null);
      focusFirst(stepErrors);
      return;
    }

    if (step < 3) {
      setErrors({});
      setSentUrl(null);
      setStep((step + 1) as EnquiryStep);
      return;
    }

    const allErrors = validateAll(values, today);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      setSentUrl(null);
      const firstInvalidStep = ([1, 2, 3] as const).find(
        (candidate) => Object.keys(validateStep(candidate, values, today)).length > 0,
      );
      if (firstInvalidStep) setStep(firstInvalidStep);
      focusFirst(allErrors);
      return;
    }

    const url = buildWhatsAppUrl(values);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const error = (key: EnquiryField) =>
    errors[key] ? (
      <p id={`enq-${key}-error`} role="alert" className="text-sm font-medium text-destructive">
        {errors[key]}
      </p>
    ) : null;
  const aria = (key: EnquiryField) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `enq-${key}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6" aria-label="Enquiry">
      <div>
        <div className="flex gap-2" aria-label={`Step ${step} of 3`}>
          {[1, 2, 3].map((number) => (
            <span
              key={number}
              aria-hidden="true"
              className={cn("h-1 flex-1", number <= step ? "bg-foreground" : "bg-border")}
            />
          ))}
        </div>
        <p className="eyebrow mt-4 text-brass-deep">Step {step} of 3</p>
        <h3 className="mt-2 font-hero text-3xl">{stepTitles[step - 1] ?? "Your event"}</h3>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {step === 1 && (
          <>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor="enq-eventType">Event type</Label>
              <Select value={values.eventType} onValueChange={(value) => set("eventType", value)}>
                <SelectTrigger id="enq-eventType" className={fieldClass} {...aria("eventType")}>
                  <SelectValue placeholder="Choose an event" />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {error("eventType")}
            </div>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor="enq-package">Package</Label>
              <Select value={values.package} onValueChange={(value) => set("package", value)}>
                <SelectTrigger id="enq-package" className={`${fieldClass} w-full min-w-0 [&>span]:truncate`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {packageOptions.map((option) => (
                    <SelectItem key={option.label} value={option.label}>
                      {option.label}
                      {option.price ? ` · ${formatPrice(option.price)}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {error("package")}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor="enq-date">Date</Label>
              <Input
                id="enq-date"
                type="date"
                min={today || undefined}
                value={values.date}
                onChange={(event) => set("date", event.target.value)}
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
                onChange={(event) => set("guests", event.target.value.replace(/\D/g, ""))}
                className={fieldClass}
                {...aria("guests")}
              />
              {error("guests")}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor="enq-name">Name</Label>
              <Input
                id="enq-name"
                autoComplete="name"
                maxLength={80}
                value={values.name}
                onChange={(event) => set("name", event.target.value)}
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
                onChange={(event) => set("phone", event.target.value)}
                className={fieldClass}
                {...aria("phone")}
              />
              {error("phone")}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step > 1 && (
          <Button
            type="button"
            variant="outline"
            className="h-12 w-full rounded-none border-foreground bg-transparent px-8 font-semibold sm:w-auto"
            onClick={() => {
              setStep((step - 1) as EnquiryStep);
              setErrors({});
              setSentUrl(null);
            }}
          >
            Back
          </Button>
        )}
        <Button
          type="submit"
          className={cn(
            "h-12 w-full rounded-none text-base font-semibold sm:w-auto sm:px-10",
            step === 1 && "sm:ml-auto",
          )}
        >
          {step === 3 && <MessageCircle className="size-5" />}
          {step === 3 ? "Send enquiry on WhatsApp" : "Continue"}
        </Button>
      </div>

      {sentUrl && (
        <p className="text-sm text-muted-foreground" role="status">
          WhatsApp should now be open with your details.{" "}
          <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline">
            Open it again
          </a>
        </p>
      )}
    </form>
  );
}
