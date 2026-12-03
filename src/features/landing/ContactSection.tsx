"use client";

import { Check } from "lucide-react";
import { type FormEvent, useId, useState } from "react";

import { Container } from "@/components/Container";
import { Button } from "@/components/ui/Button";
import { contactContent } from "@/content/contact";
import { cn } from "@/utils/Helpers";

type FormValues = {
  name: string;
  contact: string;
  city: string;
  service: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  contact: "",
  city: "",
  service: contactContent.serviceOptions[0],
  notes: "",
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Tuliskan nama lengkap Anda minimal 2 karakter.";
  }

  const trimmedContact = values.contact.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
  const isPhone = /^[+\d\s()-]{9,20}$/.test(trimmedContact);
  if (!trimmedContact || (!isEmail && !isPhone)) {
    errors.contact = "Masukkan alamat email atau nomor WhatsApp yang valid.";
  }

  if (values.city.trim().length < 2) {
    errors.city = "Sebutkan kota lokasi lahan atau bangunan Anda.";
  }

  return errors;
}

export function ContactSection() {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  const nameId = `${formId}-name`;
  const contactId = `${formId}-contact`;
  const cityId = `${formId}-city`;
  const serviceId = `${formId}-service`;
  const notesId = `${formId}-notes`;

  return (
    <section
      id={contactContent.id}
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-line bg-sand/45 py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <h2
                id="contact-heading"
                className="font-display text-[2.5rem] leading-[1.04] font-normal tracking-[-0.02em] text-ink sm:text-[3.25rem] xl:text-[3.75rem]"
              >
                {contactContent.heading}
              </h2>
              <p className="max-w-[44ch] text-base leading-[1.7] text-ink/80">
                {contactContent.description}
              </p>
            </div>

            <dl className="divide-y divide-line border-y border-line">
              {contactContent.studioDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-col gap-1 py-4"
                >
                  <dt className="text-xs font-bold tracking-[0.12em] uppercase text-clay">
                    {detail.label}
                  </dt>
                  <dd className="text-sm leading-[1.6] text-ink">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[24px] border border-line bg-paper p-6 sm:p-8 lg:col-span-7 lg:p-10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start gap-5 py-6"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-forest text-paper">
                  <Check aria-hidden="true" className="size-5" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-[2rem] leading-[1.1] font-normal text-ink">
                    {contactContent.form.successTitle}
                  </h3>
                  <p className="max-w-[48ch] text-base leading-[1.65] text-stone">
                    {contactContent.form.successBody}
                  </p>
                </div>
                <Button type="button" variant="ghost" onClick={handleReset}>
                  {contactContent.form.resetLabel}
                </Button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={nameId}
                      className="text-sm font-semibold text-ink"
                    >
                      Nama lengkap
                    </label>
                    <input
                      id={nameId}
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) =>
                        handleChange("name", event.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? `${nameId}-error` : undefined
                      }
                      placeholder="Raka Pradipta"
                      className={cn(
                        "h-12 rounded-sm border bg-paper px-4 text-sm text-ink placeholder:text-stone/70 transition-colors duration-150 focus:border-forest focus:outline-none",
                        errors.name ? "border-clay" : "border-line",
                      )}
                    />
                    {errors.name ? (
                      <p
                        id={`${nameId}-error`}
                        className="text-xs font-medium text-clay"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={contactId}
                      className="text-sm font-semibold text-ink"
                    >
                      Email atau WhatsApp
                    </label>
                    <input
                      id={contactId}
                      name="contact"
                      type="text"
                      autoComplete="email"
                      value={values.contact}
                      onChange={(event) =>
                        handleChange("contact", event.target.value)
                      }
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={
                        errors.contact ? `${contactId}-error` : undefined
                      }
                      placeholder="nama@domain.id atau 0812..."
                      className={cn(
                        "h-12 rounded-sm border bg-paper px-4 text-sm text-ink placeholder:text-stone/70 transition-colors duration-150 focus:border-forest focus:outline-none",
                        errors.contact ? "border-clay" : "border-line",
                      )}
                    />
                    {errors.contact ? (
                      <p
                        id={`${contactId}-error`}
                        className="text-xs font-medium text-clay"
                      >
                        {errors.contact}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={cityId}
                      className="text-sm font-semibold text-ink"
                    >
                      Kota lokasi proyek
                    </label>
                    <input
                      id={cityId}
                      name="city"
                      type="text"
                      value={values.city}
                      onChange={(event) =>
                        handleChange("city", event.target.value)
                      }
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={
                        errors.city ? `${cityId}-error` : undefined
                      }
                      placeholder="Jakarta Selatan / Bandung / Bali"
                      className={cn(
                        "h-12 rounded-sm border bg-paper px-4 text-sm text-ink placeholder:text-stone/70 transition-colors duration-150 focus:border-forest focus:outline-none",
                        errors.city ? "border-clay" : "border-line",
                      )}
                    />
                    {errors.city ? (
                      <p
                        id={`${cityId}-error`}
                        className="text-xs font-medium text-clay"
                      >
                        {errors.city}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor={serviceId}
                      className="text-sm font-semibold text-ink"
                    >
                      Kebutuhan utama
                    </label>
                    <select
                      id={serviceId}
                      name="service"
                      value={values.service}
                      onChange={(event) =>
                        handleChange("service", event.target.value)
                      }
                      className="h-12 rounded-sm border border-line bg-paper px-4 text-sm text-ink transition-colors duration-150 focus:border-forest focus:outline-none"
                    >
                      {contactContent.serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor={notesId}
                    className="text-sm font-semibold text-ink"
                  >
                    Ringkasan lahan atau rencana (opsional)
                  </label>
                  <textarea
                    id={notesId}
                    name="notes"
                    rows={3}
                    value={values.notes}
                    onChange={(event) =>
                      handleChange("notes", event.target.value)
                    }
                    placeholder="Mis. lahan 12×20 m, rencana 2 lantai gaya tropis modern, target mulai kuartal depan."
                    className="rounded-sm border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-stone/70 transition-colors duration-150 focus:border-forest focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <Button type="submit" variant="primary" showArrow>
                    {contactContent.form.submitLabel}
                  </Button>
                  <p className="text-xs text-stone">
                    Respons langsung dari tim arsitek, bukan penjawab otomatis.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
