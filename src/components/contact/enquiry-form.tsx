"use client";

import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { categories } from "@/lib/content";
import { emptyEnquiry, formatEnquiry, parseEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { site, whatsappUrl } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "failed" | "limited";
type FieldName = keyof Enquiry;

const fieldOrder = Object.keys(emptyEnquiry) as FieldName[];
const control =
  "w-full border-b border-white/45 bg-transparent py-3 text-base text-white transition-colors duration-300 placeholder:text-fog [&_option]:bg-coal hover:border-white focus:border-white focus:outline-none focus:shadow-[0_1px_0_0_var(--color-white)] aria-invalid:border-error";

export function EnquiryForm() {
  const [values, setValues] = useState<Enquiry>(emptyEnquiry);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const update = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const checkOnBlur = (name: FieldName) => {
    if (!values[name]) return;
    setErrors((current) => ({ ...current, [name]: validateEnquiry(parseEnquiry(values))[name] }));
  };

  const showErrors = (found: EnquiryErrors) => {
    setErrors(found);
    const first = fieldOrder.find((name) => found[name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const enquiry = parseEnquiry(values);
    const found = validateEnquiry(enquiry);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      showErrors(found);
      return;
    }

    const website = new FormData(event.currentTarget).get("website");
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, website }),
      });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; errors?: EnquiryErrors };
      if (response.ok && result.ok) {
        setStatus("sent");
        setValues(emptyEnquiry);
      } else if (response.status === 422 && result.errors) {
        setStatus("idle");
        showErrors(result.errors);
      } else {
        setStatus(response.status === 429 ? "limited" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="flex min-h-96 flex-col items-start justify-center">
        <span className="grid size-14 place-items-center rounded-full bg-white text-ink">
          <Check aria-hidden className="size-7" />
        </span>
        <h3 className="mt-6 text-heading">Enquiry sent</h3>
        <p className="mt-3 max-w-md text-lead text-fog">
          Thank you. We have your details and will reply by phone or email. For anything urgent, call {site.phone.display}.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link-line mt-8 py-1 font-display font-medium">
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (name: FieldName) => ({
    id: `enquiry-${name}`,
    name,
    value: values[name],
    onBlur: () => checkOnBlur(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
    className: control,
  });
  const onInput = (event: { target: { name: string; value: string } }) => update(event.target.name as FieldName, event.target.value);
  const fallbackText = formatEnquiry(parseEnquiry(values));

  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-label="Enquiry form">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field name="name" label="Full Name" error={errors.name}>
          <input {...field("name")} onChange={onInput} autoComplete="name" required />
        </Field>
        <Field name="company" label="Company Name" error={errors.company}>
          <input {...field("company")} onChange={onInput} autoComplete="organization" required />
        </Field>
        <Field name="phone" label="Phone Number" error={errors.phone}>
          <input {...field("phone")} onChange={onInput} type="tel" inputMode="tel" autoComplete="tel" required />
        </Field>
        <Field name="email" label="Email Address" error={errors.email}>
          <input {...field("email")} onChange={onInput} type="email" inputMode="email" autoComplete="email" required />
        </Field>
        <Field name="requirement" label="Product Requirement" error={errors.requirement}>
          <select {...field("requirement")} onChange={onInput} required>
            <option value="">Select an upper type</option>
            {categories.map(({ slug, title }) => (
              <option key={slug}>{title}</option>
            ))}
            <option>Something else</option>
          </select>
        </Field>
        <Field name="quantity" label="Estimated Quantity" optional error={errors.quantity}>
          <input {...field("quantity")} onChange={onInput} placeholder="Pairs per order or month" />
        </Field>
        <Field name="message" label="Message" error={errors.message} className="sm:col-span-2">
          <textarea {...field("message")} onChange={onInput} rows={4} placeholder="Style, material, sizes, timeline" required />
        </Field>
      </div>

      <div aria-hidden className="absolute -left-[9999px]" inert>
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div aria-live="polite">
        {(status === "failed" || status === "limited") && (
          <div className="mt-8 border-l-2 border-error bg-coal p-5">
            <p className="font-display font-medium text-error">
              {status === "limited" ? "Too many attempts. Your enquiry was not sent." : "Your enquiry was not sent."}
            </p>
            <p className="mt-1 text-fog">What you typed is still here. Send it straight to us instead:</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-display font-medium">
              <a href={whatsappUrl(`Website enquiry\n\n${fallbackText}`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
                <FaWhatsapp aria-hidden className="size-5" /> Send on WhatsApp
              </a>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Shoe upper enquiry")}&body=${encodeURIComponent(fallbackText)}`}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                Send by email
              </a>
            </div>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-9 inline-flex min-h-14 w-full items-center justify-center caps gap-3 bg-white px-8 text-ink transition-colors duration-300 hover:bg-white/80 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? "Sending" : "Submit Enquiry"}
        {status === "sending" ? (
          <LoaderCircle aria-hidden className="size-4 animate-spin" />
        ) : (
          <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </button>
    </form>
  );
}

type FieldProps = {
  name: FieldName;
  label: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
};

function Field({ name, label, error, optional, className = "", children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={`enquiry-${name}`} className="block font-display text-sm font-medium">
        {label} {optional && <span className="font-normal text-fog">(Optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`enquiry-${name}-error`} className="mt-2 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
