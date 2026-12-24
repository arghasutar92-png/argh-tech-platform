import {
  Blocks,
  Clock3,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

const metrics = [
  { value: "24/7", label: "Automated FAQ Coverage" },
  { value: "< 1s", label: "Fast Next.js Load Mindset" },
  { value: "0%", label: "Hallucination Policy (Locked Knowledge)" },
];

const benefits = [
  {
    title: "Zero Hallucinations (Safe AI)",
    description:
      "Strict rule-based boundaries ensure your AI assistant only replies using approved business facts.",
    icon: ShieldCheck,
  },
  {
    title: "Deterministic Backend Reliability",
    description:
      "Critical checks like lead scoring, validation, and data logging run on exact code rules—never guesswork.",
    icon: SlidersHorizontal,
  },
  {
    title: "Save Hours Every Week",
    description:
      "Pre-qualification filters out low-intent inquiries so you spend time only on serious buyers.",
    icon: Clock3,
  },
  {
    title: "Clean, Scalable Architecture",
    description:
      "Modular Next.js frontend ready to connect smoothly with AI agents and Python automation backends.",
    icon: Blocks,
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="border-t border-slate-200/80 bg-slate-50 px-5 py-20 text-slate-900 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-blue-700">
            WHY ARGH TECH
          </span>
          <h2 className="mt-5 text-3xl leading-tight font-bold tracking-[-0.035em] text-slate-900 sm:text-4xl lg:text-5xl">
            Built for Speed, Accuracy &amp; Real Business Growth
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Reliable automation and clean engineering help your business
            respond faster, qualify leads consistently, and avoid missed
            opportunities.
          </p>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {metrics.map(({ value, label }) => (
            <div
              key={label}
              className="rounded-xl border border-slate-200 bg-white px-5 py-5 text-center shadow-sm sm:px-4"
            >
              <p className="text-2xl font-bold tracking-tight text-blue-600 sm:text-3xl">
                {value}
              </p>
              <p className="mt-1.5 text-sm font-medium leading-5 text-slate-600">
                {label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {benefits.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                {title}
              </h3>
              <p className="mt-2.5 text-base leading-7 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
