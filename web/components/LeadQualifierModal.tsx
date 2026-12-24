"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
  MessageCircle,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { OPEN_LEAD_QUALIFIER_EVENT } from "@/lib/interaction-events";

const budgetOptions = [
  "Below ₹3,000",
  "₹3,000 – ₹5,000",
  "Above ₹5,000",
] as const;
const timelineOptions = ["Immediate", "Within 2 Weeks", "Just Exploring"] as const;
const serviceOptions = [
  "Landing Page",
  "Smart Lead-Qualifier",
  "Restricted 24/7 AI FAQ Assistant",
  "Auto Lead Logger",
  "Full Package",
] as const;

type Budget = (typeof budgetOptions)[number];
type Timeline = (typeof timelineOptions)[number];
type Service = (typeof serviceOptions)[number];
type LeadTier = "Hot" | "Warm" | "Cold";
type ApiLeadTier = "hot" | "warm" | "cold";

type LeadForm = {
  name: string;
  email: string;
  phone: string;
  budget: Budget;
  timeline: Timeline;
  service: Service;
};

type LeadSubmission = {
  ok: true;
  logged: boolean;
  duplicate: boolean;
  tier: ApiLeadTier;
  score: number;
  webhook_warning: string | null;
};

const tierStyles: Record<LeadTier, string> = {
  Hot: "border-rose-300 bg-rose-50 text-rose-700",
  Warm: "border-amber-300 bg-amber-50 text-amber-700",
  Cold: "border-sky-300 bg-sky-50 text-sky-700",
};

function getLeadTier(budget: Budget, timeline: Timeline): LeadTier {
  if (budget === "Above ₹5,000" && timeline === "Immediate") {
    return "Hot";
  }

  if (timeline === "Just Exploring" || budget === "Below ₹3,000") {
    return "Cold";
  }

  if (
    (budget === "₹3,000 – ₹5,000" &&
      (timeline === "Immediate" || timeline === "Within 2 Weeks")) ||
    (budget === "Above ₹5,000" && timeline === "Within 2 Weeks")
  ) {
    return "Warm";
  }

  return "Cold";
}

function isOption<T extends string>(
  options: readonly T[],
  value: string,
): value is T {
  return options.some((option) => option === value);
}

function makeWhatsAppUrl(lead: LeadForm, tier: ApiLeadTier): string {
  const message = [
    `Hi Argh Tech, here is a ${tier.toUpperCase()} lead summary.`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone/WhatsApp: ${lead.phone}`,
    `Budget: ${lead.budget}`,
    `Timeline: ${lead.timeline}`,
    `Service: ${lead.service}`,
    "Please follow up with this lead.",
  ].join("\n");

  return `https://wa.me/917063684875?text=${encodeURIComponent(message)}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isLeadSubmission(value: unknown): value is LeadSubmission {
  return (
    isRecord(value) &&
    value.ok === true &&
    typeof value.logged === "boolean" &&
    typeof value.duplicate === "boolean" &&
    (value.tier === "hot" || value.tier === "warm" || value.tier === "cold") &&
    typeof value.score === "number" &&
    (typeof value.webhook_warning === "string" ||
      value.webhook_warning === null)
  );
}

const inputClassName =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15";

export default function LeadQualifierModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submission, setSubmission] = useState<LeadSubmission | null>(null);
  const [lead, setLead] = useState<LeadForm>({
    name: "",
    email: "",
    phone: "",
    budget: "Below ₹3,000",
    timeline: "Immediate",
    service: "Smart Lead-Qualifier",
  });
  const tier = getLeadTier(lead.budget, lead.timeline);

  useEffect(() => {
    const openModal = () => setIsOpen(true);
    window.addEventListener(OPEN_LEAD_QUALIFIER_EVENT, openModal);
    return () =>
      window.removeEventListener(OPEN_LEAD_QUALIFIER_EVENT, openModal);
  }, []);

  function updateLead<Field extends keyof LeadForm>(
    field: Field,
    value: LeadForm[Field],
  ) {
    setLead((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    let response: Response;
    try {
      response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      });
    } catch {
      setSubmitError("Could not reach the lead logger. Please try again.");
      setIsSubmitting(false);
      return;
    }

    let result: unknown;
    try {
      result = await response.json();
    } catch {
      setSubmitError("The lead service returned an invalid response.");
      setIsSubmitting(false);
      return;
    }

    if (!response.ok) {
      const message =
        isRecord(result) && typeof result.error === "string"
          ? result.error
          : "Lead could not be logged. Please try again.";
      setSubmitError(message);
      setIsSubmitting(false);
      return;
    }

    if (!isLeadSubmission(result)) {
      setSubmitError("The lead service returned an invalid response.");
      setIsSubmitting(false);
      return;
    }

    setSubmission(result);
    setIsSubmitting(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-800"
      >
        Check lead fit
        <ArrowUpRight size={14} aria-hidden="true" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4">
          <button
            type="button"
            aria-label="Close lead qualifier"
            className="absolute inset-0 cursor-default bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-qualifier-title"
            className="relative my-auto max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close lead qualifier"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={19} aria-hidden="true" />
            </button>

            <div className="pr-10">
              <p className="text-xs font-bold tracking-[0.12em] text-blue-700">
                SMART LEAD-QUALIFIER
              </p>
              <h2
                id="lead-qualifier-title"
                className="mt-2 text-2xl font-bold tracking-tight text-slate-900"
              >
                Tell us about your project
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Get an instant, rule-based lead fit preview and send your
                details directly to Argh Tech on WhatsApp.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <span className="text-sm font-medium text-slate-700">
                Lead fit preview
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${tierStyles[tier]}`}
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                {tier}
              </span>
            </div>

            {submission ? (
              <div
                role="status"
                className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center sm:p-6"
              >
                <CheckCircle2
                  size={34}
                  className="mx-auto text-emerald-600"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {submission.duplicate
                    ? "Already Logged & Alert Ready"
                    : "Logged & Alert Ready"}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {submission.duplicate
                    ? "This lead was already logged recently, so a duplicate record was not created."
                    : `Your ${submission.tier} lead was logged with a score of ${submission.score}.`}
                  {" "}Share the summary directly with Argh Tech on WhatsApp.
                </p>
                {submission.webhook_warning && (
                  <p className="mt-3 text-sm text-amber-800" role="alert">
                    {submission.webhook_warning}
                  </p>
                )}
                <a
                  href={makeWhatsAppUrl(lead, submission.tier)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Share Lead Alert on WhatsApp
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmission(null)}
                  className="mt-3 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900"
                >
                  Log another lead
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Name
                    <input
                      className={inputClassName}
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      value={lead.name}
                      onChange={(event) =>
                        updateLead("name", event.target.value)
                      }
                      required
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Email
                    <input
                      className={inputClassName}
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={lead.email}
                      onChange={(event) =>
                        updateLead("email", event.target.value)
                      }
                      required
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Phone / WhatsApp
                    <input
                      className={inputClassName}
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="+91 9876543210"
                      value={lead.phone}
                      onChange={(event) =>
                        updateLead("phone", event.target.value)
                      }
                      required
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Service
                    <select
                      className={inputClassName}
                      name="service"
                      value={lead.service}
                      onChange={(event) => {
                        const value = event.target.value;
                        if (isOption(serviceOptions, value)) {
                          updateLead("service", value);
                        }
                      }}
                    >
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Budget
                    <select
                      className={inputClassName}
                      name="budget"
                      value={lead.budget}
                      onChange={(event) => {
                        const value = event.target.value;
                        if (isOption(budgetOptions, value)) {
                          updateLead("budget", value);
                        }
                      }}
                    >
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Timeline
                    <select
                      className={inputClassName}
                      name="timeline"
                      value={lead.timeline}
                      onChange={(event) => {
                        const value = event.target.value;
                        if (isOption(timelineOptions, value)) {
                          updateLead("timeline", value);
                        }
                      }}
                    >
                      {timelineOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {submitError && (
                  <p className="text-sm text-rose-700" role="alert">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/15 transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <MessageCircle size={17} aria-hidden="true" />
                  )}
                  {isSubmitting ? "Logging lead…" : "Submit Lead"}
                </button>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
}
