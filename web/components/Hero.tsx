import {
  ArrowDownRight,
  ArrowUpRight,
  BellRing,
  Check,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

export default function Hero() {
  return (
    <main
      id="top"
      className="relative isolate min-h-[calc(100svh-73px)] overflow-hidden bg-[#0B1120]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_72%_38%,rgba(37,99,235,0.2),transparent_38%),radial-gradient(ellipse_at_22%_12%,rgba(56,189,248,0.08),transparent_28%)]"
      />
      <div className="mx-auto grid min-h-[calc(100svh-73px)] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">
        <section className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-3.5 py-2 text-xs font-semibold tracking-wide text-sky-200 sm:text-sm">
            <Sparkles size={15} className="text-[#38BDF8]" />
            Next.js Websites &amp; Smart Automation
          </div>

          <h1 className="text-4xl leading-[1.12] font-bold tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.55rem]">
            Turn Website Visitors Into{" "}
            <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">
              Qualified Leads
            </span>{" "}
            Automatically
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Launch a fast, custom Next.js website powered by smart lead
            filtering, safe AI FAQ chat, and instant alerts—so the right
            opportunities never get missed.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-950/40 transition-all hover:-translate-y-0.5 hover:bg-blue-500"
            >
              Book a Call
              <ArrowUpRight size={17} />
            </a>
            <a
              href="https://wa.me/917063684875?text=Hi%20Argh%20Tech,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              <MessageCircle size={17} className="text-sky-300" />
              Message on WhatsApp
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-slate-400">
            <div className="flex -space-x-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B1120] bg-blue-500/20 text-blue-200">
                <Check size={14} />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0B1120] bg-sky-500/20 text-sky-200">
                <ShieldCheck size={14} />
              </span>
            </div>
            Built for speed, designed for trust
          </div>
        </section>

        <section
          aria-label="Live lead pipeline preview"
          className="relative mx-auto w-full max-w-xl lg:ml-auto"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[2rem] bg-blue-500/10 blur-3xl"
          />
          <div className="absolute -right-3 -top-5 z-10 hidden items-center gap-2 rounded-xl border border-emerald-300/15 bg-[#111c2c]/95 px-4 py-3 shadow-2xl shadow-black/30 sm:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
              <BellRing size={16} />
            </span>
            <span>
              <span className="block text-[11px] text-slate-400">
                Notification
              </span>
              <span className="block text-xs font-semibold text-white">
                Instant Alert Sent
              </span>
            </span>
            <Check size={14} className="ml-1 text-emerald-300" />
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101a2b]/90 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
                  <UsersRound size={18} />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Live Lead Pipeline
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Your website, working 24/7
                  </p>
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                LIVE
              </span>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-400/10 text-sky-300">
                      <UsersRound size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Incoming visitor
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Pricing page · just now
                      </p>
                    </div>
                  </div>
                  <ArrowDownRight size={17} className="text-slate-500" />
                </div>
              </div>

              <div className="rounded-xl border border-blue-300/15 bg-gradient-to-br from-blue-500/[0.12] to-sky-400/[0.04] p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-300">
                      Smart Lead-Qualifier
                    </p>
                    <p className="mt-2 text-2xl font-bold tracking-tight text-white">
                      94%
                      <span className="ml-2 text-sm font-semibold text-emerald-300">
                        Hot Lead
                      </span>
                    </p>
                  </div>
                  <span className="rounded-lg bg-emerald-400/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    High intent
                  </span>
                </div>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-blue-500 to-sky-300" />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-400/10 text-violet-300">
                    <Sparkles size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      AI FAQ assistant
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Helpful answers, human handoff
                    </p>
                  </div>
                </div>
                <span className="whitespace-nowrap rounded-full border border-emerald-300/15 bg-emerald-300/[0.07] px-2.5 py-1 text-[10px] font-medium text-emerald-200">
                  24/7 Safe Mode Active
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 hidden items-center gap-2.5 rounded-xl border border-white/10 bg-[#111c2c]/95 px-4 py-3 shadow-2xl shadow-black/30 sm:flex">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-400/10 text-blue-300">
              <BellRing size={15} />
            </span>
            <span className="text-xs font-semibold text-white">
              Lead logged automatically
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
