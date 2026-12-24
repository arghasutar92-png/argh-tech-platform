import { BellRing, Bot, Filter } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Capture & Qualify",
    description:
      "Visitors land on your fast Next.js page and answer a few smart pre-qualification questions that score intent automatically.",
    tag: "Smart Filtering",
    icon: Filter,
  },
  {
    number: "02",
    title: "Instant AI Answers",
    description:
      "Questions are answered 24/7 by a restricted AI FAQ assistant locked strictly to your approved business information—zero guesswork.",
    tag: "Hallucination-Free",
    icon: Bot,
  },
  {
    number: "03",
    title: "Auto Log & Alert",
    description:
      "Every qualified lead is logged cleanly to your system and triggers an instant notification so you can follow up fast.",
    tag: "Instant Notification",
    icon: BellRing,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-slate-800/70 bg-[#0B1120] px-5 py-20 text-white sm:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(37,99,235,0.12),transparent_48%)]"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <span className="inline-flex rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-3.5 py-1.5 text-xs font-bold tracking-[0.12em] text-sky-200">
            HOW IT WORKS
          </span>
          <h2 className="mt-5 text-3xl leading-tight font-bold tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
            From First Visit to Qualified Lead in 3 Simple Steps
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
            Your fast landing page, safe AI assistant, and automated backend
            work together smoothly to qualify, answer, and notify—without
            missing a lead.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          <div
            aria-hidden="true"
            className="absolute top-[52px] right-[16%] left-[16%] z-0 hidden h-px bg-gradient-to-r from-blue-500/0 via-blue-400/40 to-sky-300/0 md:block"
          />
          {steps.map(({ number, title, description, tag, icon: Icon }) => (
            <article
              key={number}
              className="group relative z-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute right-6 top-5 text-5xl leading-none font-bold tracking-[-0.06em] text-white/[0.055] sm:right-8 sm:top-6 sm:text-6xl"
              >
                {number}
              </span>

              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-sky-300 shadow-[0_0_24px_rgba(37,99,235,0.12)]">
                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <p className="mt-7 text-xs font-bold tracking-[0.12em] text-blue-300">
                STEP {number}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 min-h-28 text-base leading-7 text-slate-400">
                {description}
              </p>
              <span className="mt-6 inline-flex rounded-full border border-blue-400/15 bg-blue-400/[0.07] px-3 py-1.5 text-xs font-semibold tracking-wide text-sky-200">
                {tag}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
