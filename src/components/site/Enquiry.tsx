import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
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
import { categoryLabel, celebrations, corporate, dietLabel, extras, formatPrice, NO_PACKAGE, packageLabel, packagePrices } from "@/lib/venue";
import { cn } from "@/lib/utils";

export type EnquiryPreset = { eventType: string; pkg: string; nonce: number };

const fieldClass = "h-14 min-w-0 rounded-none border-0 border-b border-input bg-transparent px-0 font-hero text-xl shadow-none md:text-xl sm:text-2xl md:sm:text-2xl focus-visible:ring-0 focus-visible:border-brass-deep focus:ring-0 focus:border-brass-deep";
const labelClass = "eyebrow text-brass-deep";
const fieldOrder: EnquiryField[] = ["eventType", "package", "date", "guests", "name", "phone"];
const stepTitles = ["Your event", "Date and guests", "Your details"] as const;
const diningGroups = (["social", "corporate"] as const).flatMap((category) =>
  (["veg", "nonveg"] as const).map((diet) => ({
    label: `${categoryLabel[category]} · ${dietLabel[diet]}`,
    options: packagePrices[category][diet].map((pkg) => ({
      label: packageLabel(category, diet, pkg.name),
      price: pkg.price,
    })),
  })),
);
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
    <form onSubmit={onSubmit} noValidate className="grid gap-8 sm:gap-10" aria-label="Enquiry">
      <div>
        <ol className="grid grid-cols-3 gap-3 border-t border-border pt-6" aria-label={`Step ${step} of 3`}>
          {["Event", "Date", "Contact"].map((title, index) => (
            <li
              key={title}
              aria-current={index + 1 === step ? "step" : undefined}
              className={cn(
                "border-t pt-4 text-[0.65rem] font-medium uppercase tracking-[0.16em] sm:text-xs",
                index + 1 <= step ? "border-brass-deep text-foreground" : "border-border text-muted-foreground",
              )}
            >
              {`0${index + 1}`} <span aria-hidden="true">·</span> {title}
            </li>
          ))}
        </ol>
        <h3 className="sr-only">{stepTitles[step - 1] ?? "Your event"}</h3>
      </div>

      <div className="grid gap-7 sm:gap-9">
        {step === 1 && (
          <>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor="enq-eventType" className={labelClass}>Your event</Label>
              <Select value={values.eventType} onValueChange={(value) => set("eventType", value)}>
                <SelectTrigger id="enq-eventType" aria-label="Event type" className={fieldClass} {...aria("eventType")}>
                  <SelectValue placeholder="Choose an event" />
                </SelectTrigger>
                <SelectContent className="rounded-none border-brass/60">
                  <SelectGroup>
                    <SelectLabel className="eyebrow px-3 py-3 text-brass-deep">Celebrations</SelectLabel>
                    {celebrations.map((type) => (
                      <SelectItem key={type} value={type} className="rounded-none px-3 py-2.5 text-base">{type}</SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectGroup>
                    <SelectLabel className="eyebrow px-3 py-3 text-brass-deep">Corporate</SelectLabel>
                    {[...corporate, "Meeting room booking"].map((type) => (
                      <SelectItem key={type} value={type} className="rounded-none px-3 py-2.5 text-base">{type}</SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectItem value="Other" className="rounded-none px-3 py-2.5 text-base">Other</SelectItem>
                </SelectContent>
              </Select>
              {error("eventType")}
            </div>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor="enq-package" className={labelClass}>Dining package</Label>
              <Select value={values.package} onValueChange={(value) => set("package", value)}>
                <SelectTrigger id="enq-package" aria-label="Package" className={`${fieldClass} w-full min-w-0 [&>span]:truncate`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-none border-brass/60">
                  <SelectItem value={NO_PACKAGE}>{NO_PACKAGE}</SelectItem>
                  {diningGroups.map((group) => (
                    <SelectGroup key={group.label}>
                      <SelectLabel className="eyebrow px-3 py-3 text-brass-deep">{group.label}</SelectLabel>
                      {group.options.map((option) => (
                        <SelectItem key={option.label} value={option.label}>
                          {option.label} · {formatPrice(option.price)}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                  <SelectGroup>
                    <SelectLabel className="eyebrow px-3 py-3 text-brass-deep">Also served</SelectLabel>
                    {extras.map((option) => (
                      <SelectItem key={option.name} value={option.name}>
                        {option.name} · {formatPrice(option.price)}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">Optional — you can decide later.</p>
              {error("package")}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="grid min-w-0 gap-2">
              <Label htmlFor="enq-date" className={labelClass}>Date</Label>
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
              <Label htmlFor="enq-guests" className={labelClass}>Guest count</Label>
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
              <Label htmlFor="enq-name" className={labelClass}>Name</Label>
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
              <Label htmlFor="enq-phone" className={labelClass}>Phone</Label>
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
        <Button
          type="submit"
          className={cn(
            "h-12 w-full rounded-none text-base font-semibold sm:order-last sm:w-auto sm:px-10",
            step === 1 && "sm:ml-auto",
          )}
        >
          {step === 3 && <MessageCircle className="size-5" />}
          {step === 3 ? "Send enquiry on WhatsApp" : "Continue"}
        </Button>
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
