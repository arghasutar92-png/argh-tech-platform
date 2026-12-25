import {
  BellRing,
  Bot,
  PanelsTopLeft,
  SlidersHorizontal,
} from "lucide-react";
import LeadQualifierModal from "@/components/LeadQualifierModal";
import ServiceAction from "@/components/ServiceAction";

const services = [
  {
    title: "High-Converting Custom Landing Page",
    description:
      "Fast, mobile-first landing pages designed to turn visitors into paying clients with clear calls to action and a smooth WhatsApp handoff.",
    tag: "Next.js • Mobile-First",
    icon: PanelsTopLeft,
    action: "See live flow",
    destination: "lead-qualifier",
  },
  {
    title: "Smart Lead-Qualifier",
    description:
      "Intelligent pre-qualification filtering that separates high-intent buyers from casual inquiries before they reach your inbox.",
    tag: "Auto Scoring • Filter Rules",
    icon: SlidersHorizontal,
    action: null,
    destination: null,
  },
  {
    title: "24/7 Verified AI FAQ Assistant",
    description:
      "A helpful 24/7 assistant that answers common client questions using verified business answers only—no wrong guesses.",
    tag: "Safe Mode • 24/7 Support",
    icon: Bot,
    action: "Try FAQ chat",
    destination: "faq-assistant",
  },
  {
    title: "Auto Lead Logger & Instant Alert",
    description:
      "Automated data capture that saves every qualified lead securely and triggers instant notifications so you never miss an opportunity.",
    tag: "Auto Sync • Instant Alerts",
    icon: BellRing,
    action: "Preview handoff",
    destination: "lead-qualifier",
  },
] as const;

export default function Services() {
  return (
    <section
      id="services"
      className="bg-slate-50 px-5 py-20 text-slate-900 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-blue-700">
            OUR SERVICES
          </span>
          <h2 className="mt-5 text-3xl leading-tight font-bold tracking-[-0.035em] text-slate-900 sm:text-4xl lg:text-5xl">
            Everything You Need to Capture &amp; Convert Leads
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Every solution is built for speed and reliability, helping you
            create a smooth path from first visit to qualified inquiry—with
            zero missed opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {services.map(
            ({
              title,
              description,
              tag,
              icon: Icon,
              action,
              destination,
            }) => (
              <article
                key={title}
                className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/[0.06] sm:p-8"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-colors group-hover:border-blue-200 group-hover:bg-blue-100">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                  {title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-7 text-slate-600">
                  {description}
                </p>
                <div className="mt-auto flex min-h-[5.25rem] flex-col items-start justify-end gap-2.5 border-t border-slate-100 pt-5">
                  <span className="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-600">
                    {tag}
                  </span>
                  {title === "Smart Lead-Qualifier" ? (
                    <LeadQualifierModal />
                  ) : action && destination ? (
                    <ServiceAction label={action} destination={destination} />
                  ) : null}
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
