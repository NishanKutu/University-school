import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Orbit,
  Sparkles,
  Building2,
} from "lucide-react";

const iconMap = {
  location: MapPin,
  phone: Phone,
  email: Mail,
  hours: Clock,
  campus: Building2,
};

export default function ContactFormSection({
  header = {},
  contactChannels = [],
  formConfig = {},
  formFields = [],
  onSubmitForm,
}) {
  // Build initial state dynamically from whatever fields the Admin Dashboard provides
  const buildInitialValues = React.useCallback(() => {
    const initial = {};
    formFields.forEach((field) => {
      if (field.type === "checkbox") {
        initial[field.name] = Boolean(field.defaultValue);
      } else {
        initial[field.name] = field.defaultValue ?? "";
      }
    });
    return initial;
  }, [formFields]);

  const [values, setValues] = React.useState(buildInitialValues);
  const [prevFormFields, setPrevFormFields] = React.useState(formFields);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  // Sync form state during render if Admin dynamically adds/removes fields
  if (prevFormFields !== formFields) {
    setPrevFormFields(formFields);
    const next = {};
    formFields.forEach((field) => {
      next[field.name] =
        values[field.name] !== undefined
          ? values[field.name]
          : field.type === "checkbox"
            ? Boolean(field.defaultValue)
            : (field.defaultValue ?? "");
    });
    setValues(next);
  }

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (typeof onSubmitForm === "function") {
        await onSubmitForm(values);
      } else {
        // Simulated network delay until backend /api/contact endpoint is wired
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setSubmitted(true);
      setValues(buildInitialValues());
    } finally {
      setSubmitting(false);
    }
  };

  const baseInputClass =
    "w-full rounded-xl border border-border/80 bg-background/85 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 backdrop-blur-sm transition-all focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20";

  return (
    <section className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* ---------------- LEFT COLUMN (5 COLS): EDITORIAL INTRO & CONTACT CHANNELS ---------------- */}
        <div className="lg:col-span-5">
          {header.eyebrow && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 backdrop-blur-md dark:text-amber-400">
              <Orbit className="h-3.5 w-3.5" />
              <span>{header.eyebrow}</span>
            </div>
          )}

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
            <span>{header.titlePrefix} </span>
            <span className="bg-linear-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-transparent dark:from-amber-300 dark:via-amber-400 dark:to-orange-400">
              {header.titleHighlight}
            </span>
          </h1>

          {header.subtitle && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {header.subtitle}
            </p>
          )}

          {/* Admin-Editable Contact Channels Stack */}
          <div className="mt-8 space-y-4">
            {contactChannels.map((channel, idx) => {
              const IconComponent =
                iconMap[channel.icon?.toLowerCase()] || MapPin;

              return (
                <div
                  key={channel.id || idx}
                  className="group flex items-start gap-4 rounded-2xl border border-border/80 bg-card/85 p-4 shadow-xs backdrop-blur-md transition-all duration-300 hover:border-amber-500/50 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 transition-transform duration-300 group-hover:scale-105 dark:text-amber-400">
                    <IconComponent className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {channel.label}
                    </p>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="mt-1 block text-sm font-semibold text-foreground transition-colors hover:text-amber-600 dark:hover:text-amber-400 sm:text-base"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-semibold text-foreground sm:text-base">
                        {channel.value}
                      </p>
                    )}
                    {channel.subtext && (
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {channel.subtext}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------------- RIGHT COLUMN (7 COLS): DYNAMIC ADMIN-EXTENSIBLE FORM ---------------- */}
        <div className="relative lg:col-span-7">
          {/* Warm Solar Corona Glow behind Form Card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 -z-10 rounded-3xl bg-linear-to-tr from-amber-500/15 via-transparent to-sky-500/15 blur-2xl"
          />

          <div className="rounded-3xl border border-border/85 bg-card/90 p-6 shadow-xl backdrop-blur-md sm:p-8 md:p-10">
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-border/70 pb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{formConfig.badge || "Direct Dispatch"}</span>
                </div>
                <h2 className="mt-1.5 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {formConfig.heading || "Send Us a Message"}
                </h2>
                {formConfig.description && (
                  <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    {formConfig.description}
                  </p>
                )}
              </div>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">
                  {formConfig.successTitle || "Message Received!"}
                </h3>
                <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {formConfig.successMessage ||
                    "Thank you for reaching out. Our admissions and campus support team will get back to you within one working day."}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full px-6"
                >
                  {formConfig.resetLabel || "Send Another Inquiry"}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {formFields
                    .filter((f) => f.enabled !== false)
                    .map((field, idx) => {
                      const isFullWidth =
                        field.colSpan === "full" ||
                        field.type === "textarea" ||
                        field.type === "checkbox";

                      if (field.type === "checkbox") {
                        return (
                          <div
                            key={field.id || field.name || idx}
                            className="sm:col-span-2"
                          >
                            <label className="flex cursor-pointer items-start gap-3 text-xs text-muted-foreground sm:text-sm">
                              <input
                                type="checkbox"
                                name={field.name}
                                required={Boolean(field.required)}
                                checked={Boolean(values[field.name])}
                                onChange={(e) =>
                                  handleChange(field.name, e.target.checked)
                                }
                                className="mt-0.5 h-4 w-4 rounded border-border accent-amber-500"
                              />
                              <span>
                                {field.label}
                                {field.required && (
                                  <span className="ml-1 text-amber-500">*</span>
                                )}
                              </span>
                            </label>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={field.id || field.name || idx}
                          className={
                            isFullWidth ? "sm:col-span-2" : "sm:col-span-1"
                          }
                        >
                          <label
                            htmlFor={`contact-field-${field.name}`}
                            className="mb-1.5 block text-xs font-semibold text-foreground sm:text-sm"
                          >
                            {field.label}
                            {field.required && (
                              <span className="ml-1 text-amber-500">*</span>
                            )}
                          </label>

                          {field.type === "select" ? (
                            <select
                              id={`contact-field-${field.name}`}
                              name={field.name}
                              required={Boolean(field.required)}
                              value={values[field.name] ?? ""}
                              onChange={(e) =>
                                handleChange(field.name, e.target.value)
                              }
                              className={baseInputClass}
                            >
                              <option value="" disabled>
                                {field.placeholder ||
                                  `Select ${field.label}...`}
                              </option>
                              {(field.options || []).map((opt, oIdx) => {
                                const optValue =
                                  typeof opt === "string" ? opt : opt.value;
                                const optLabel =
                                  typeof opt === "string" ? opt : opt.label;
                                return (
                                  <option key={oIdx} value={optValue}>
                                    {optLabel}
                                  </option>
                                );
                              })}
                            </select>
                          ) : field.type === "textarea" ? (
                            <textarea
                              id={`contact-field-${field.name}`}
                              name={field.name}
                              rows={field.rows || 4}
                              required={Boolean(field.required)}
                              placeholder={field.placeholder || ""}
                              value={values[field.name] ?? ""}
                              onChange={(e) =>
                                handleChange(field.name, e.target.value)
                              }
                              className={baseInputClass}
                            />
                          ) : (
                            <input
                              id={`contact-field-${field.name}`}
                              type={field.type || "text"}
                              name={field.name}
                              required={Boolean(field.required)}
                              placeholder={field.placeholder || ""}
                              value={values[field.name] ?? ""}
                              onChange={(e) =>
                                handleChange(field.name, e.target.value)
                              }
                              className={baseInputClass}
                            />
                          )}
                        </div>
                      );
                    })}
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-11 w-full rounded-full bg-amber-500 px-8 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-all hover:bg-amber-400 sm:w-auto"
                  >
                    <span>
                      {submitting
                        ? "Sending..."
                        : formConfig.submitLabel || "Send Message"}
                    </span>
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
