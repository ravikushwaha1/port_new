"use client";

import { useId, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import {
  submitContactForm,
  validateContactFields,
  type ContactPayload,
} from "@/lib/contact";
import { BentoCard } from "@/components/ui/BentoCard";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

type FormFields = ContactPayload;

const INITIAL_VALUES: FormFields = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const [values, setValues] = useState<FormFields>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormFields, boolean>>>({});
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
    showMailtoFallback?: boolean;
  } | null>(null);

  const nameId = useId();
  const emailId = useId();
  const emailHintId = useId();
  const subjectId = useId();
  const messageId = useId();

  const errors = validateContactFields(values);
  const showError = (field: keyof FormFields) =>
    Boolean((touched[field] || submittedOnce) && errors[field]);

  const handleFieldChange = (field: keyof FormFields, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (statusBanner) setStatusBanner(null);
  };

  const handleBlur = (field: keyof FormFields) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim() || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${portfolioConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedOnce(true);

    const validationErrors = validateContactFields(values);
    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = (["name", "email", "subject", "message"] as const).find(
        (key) => validationErrors[key]
      );
      if (firstInvalidField) {
        const idMap: Record<keyof FormFields, string> = {
          name: nameId,
          email: emailId,
          subject: subjectId,
          message: messageId,
        };
        document.getElementById(idMap[firstInvalidField])?.focus();
      }
      return;
    }

    setSubmitting(true);
    setStatusBanner(null);

    const result = await submitContactForm(values);

    setSubmitting(false);

    if (result.ok) {
      setStatusBanner({ type: "success", text: result.message });
      setValues(INITIAL_VALUES);
      setTouched({});
      setSubmittedOnce(false);
      return;
    }

    setStatusBanner({
      type: "error",
      text: result.message,
      showMailtoFallback: !result.configured,
    });
  };

  const externalProfiles = portfolioConfig.social.filter((item) => item.id !== "email");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-20 space-y-8 sm:mt-24"
    >
      <SectionHeader
        id="contact-heading"
        index="Contact"
        title="Get in Touch"
        subtitle="Open to software engineering internships, collaborative builds, and full-stack or ML engineering roles."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <BentoCard className="flex flex-col justify-between gap-8 border-t-4 border-t-[var(--accent)] lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Direct Contact
              </p>
              <h3 className="font-display text-2xl font-bold leading-tight text-[var(--ink)] sm:text-3xl">
                Let&apos;s build something dependable.
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Reach out directly by email or connect across GitHub, LinkedIn, and
                LeetCode.
              </p>

              <div className="rounded-[var(--radius-inner)] border border-[var(--border)] bg-[var(--surface-subtle)] p-4">
                <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Email Address
                </p>
                <a
                  href={`mailto:${portfolioConfig.email}`}
                  className="mt-1 block break-all font-mono-tabular text-sm font-semibold text-[var(--accent)] underline underline-offset-4"
                >
                  {portfolioConfig.email}
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${portfolioConfig.email}`}
                  className="control-interactive inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <CopyEmailButton email={portfolioConfig.email} />
              </div>

              <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                {externalProfiles.map((profile) => (
                  <a
                    key={profile.id}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="control-interactive group inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono-tabular text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>{profile.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Contact Form Card */}
          <BentoCard className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor={nameId}
                    className="block text-sm font-medium text-[var(--ink)]"
                  >
                    Name
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleFieldChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    aria-invalid={showError("name") ? "true" : "false"}
                    aria-describedby={showError("name") ? `${nameId}-err` : undefined}
                    data-invalid={showError("name") ? "true" : "false"}
                    placeholder="Your full name"
                    className="field-control min-h-[46px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                  />
                  {showError("name") ? (
                    <p
                      id={`${nameId}-err`}
                      className="flex items-center gap-1.5 text-xs text-[var(--error)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={emailId}
                    className="block text-sm font-medium text-[var(--ink)]"
                  >
                    Email
                  </label>
                  <span
                    id={emailHintId}
                    className="block font-mono-tabular text-xs text-[var(--ink-muted)]"
                  >
                    Format: you@example.com
                  </span>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={showError("email") ? "true" : "false"}
                    aria-describedby={
                      showError("email")
                        ? `${emailHintId} ${emailId}-err`
                        : emailHintId
                    }
                    data-invalid={showError("email") ? "true" : "false"}
                    placeholder="recruiter@company.com"
                    className="field-control min-h-[46px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                  />
                  {showError("email") ? (
                    <p
                      id={`${emailId}-err`}
                      className="flex items-center gap-1.5 text-xs text-[var(--error)]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={subjectId}
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Subject
                </label>
                <input
                  id={subjectId}
                  name="subject"
                  type="text"
                  required
                  minLength={3}
                  value={values.subject}
                  onChange={(e) => handleFieldChange("subject", e.target.value)}
                  onBlur={() => handleBlur("subject")}
                  aria-invalid={showError("subject") ? "true" : "false"}
                  aria-describedby={
                    showError("subject") ? `${subjectId}-err` : undefined
                  }
                  data-invalid={showError("subject") ? "true" : "false"}
                  placeholder="Software Engineer Internship Opportunity"
                  className="field-control min-h-[46px] w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                />
                {showError("subject") ? (
                  <p
                    id={`${subjectId}-err`}
                    className="flex items-center gap-1.5 text-xs text-[var(--error)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={messageId}
                  className="block text-sm font-medium text-[var(--ink)]"
                >
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  value={values.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={showError("message") ? "true" : "false"}
                  aria-describedby={
                    showError("message") ? `${messageId}-err` : undefined
                  }
                  data-invalid={showError("message") ? "true" : "false"}
                  placeholder="Share details about the role, project, or collaboration..."
                  className="field-control w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent)] focus:outline-none"
                />
                {showError("message") ? (
                  <p
                    id={`${messageId}-err`}
                    className="flex items-center gap-1.5 text-xs text-[var(--error)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                ) : null}
              </div>

              <div aria-live="polite" className="min-h-[1rem]">
                {statusBanner ? (
                  <div
                    role="status"
                    className={
                      statusBanner.type === "success"
                        ? "flex flex-col gap-2 rounded-lg border border-[var(--success)] bg-[var(--success-soft)] p-3.5 text-sm text-[var(--ink)]"
                        : "flex flex-col gap-3 rounded-lg border border-[var(--error)] bg-[var(--error-soft)] p-3.5 text-sm text-[var(--ink)]"
                    }
                  >
                    <div className="flex items-start gap-2.5">
                      {statusBanner.type === "success" ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--error)]"
                          aria-hidden="true"
                        />
                      )}
                      <span>{statusBanner.text}</span>
                    </div>

                    {statusBanner.showMailtoFallback ? (
                      <div>
                        <a
                          href={buildMailtoHref()}
                          className="control-interactive inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 font-mono-tabular text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open Pre-Filled Email</span>
                        </a>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="control-interactive inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  All fields required
                </p>
              </div>
            </form>
          </BentoCard>
        </div>
      </Reveal>
    </section>
  );
}
