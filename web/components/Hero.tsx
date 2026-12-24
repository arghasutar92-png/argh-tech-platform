"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Check,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import {
  OPEN_FAQ_ASSISTANT_EVENT,
  OPEN_LEAD_QUALIFIER_EVENT,
} from "@/lib/interaction-events";

export default function Hero() {
  function openLeadQualifier() {
    window.dispatchEvent(new Event(OPEN_LEAD_QUALIFIER_EVENT));
  }

  function openFaqAssistant() {
    window.dispatchEvent(new Event(OPEN_FAQ_ASSISTANT_EVENT));
  }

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
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101a2b]/90 shadow-2xl shadow-blue-950/40 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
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
              <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/30 bg-emerald-300/[0.12] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-emerald-200">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                LIVE
              </span>
            </div>

            <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
              <button
                type="button"
                aria-label="Open Smart Lead-Qualifier form"
                onClick={openLeadQualifier}
                className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/[0.12] bg-white/[0.035] p-3.5 text-left transition-colors hover:border-blue-400/50 hover:bg-blue-400/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:p-4"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-400/10 text-sky-300">
                    <UsersRound size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">
                      Incoming visitor
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      Landing page inquiry · 2m ago
                    </span>
                  </span>
                </span>
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-slate-400 transition-colors group-hover:text-sky-300"
                />
              </button>

              <button
                type="button"
                aria-label="Open Smart Lead-Qualifier form with the lead preview"
                onClick={openLeadQualifier}
                className="group block w-full cursor-pointer rounded-xl border border-blue-300/20 bg-gradient-to-br from-blue-500/[0.12] to-sky-400/[0.04] p-3.5 text-left transition-colors hover:border-blue-300/60 hover:from-blue-500/[0.18] hover:to-sky-400/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:p-4"
              >
                <span className="flex flex-wrap items-start justify-between gap-3">
                  <span>
                    <span className="block text-xs font-medium text-slate-200">
                      Smart Lead-Qualifier
                    </span>
                    <span className="mt-2 block text-2xl font-bold tracking-tight text-white">
                      94%
                      <span className="ml-2 text-sm font-semibold text-emerald-200">
                        Hot Lead
                      </span>
                    </span>
                  </span>
                  <span className="rounded-lg border border-emerald-300/35 bg-emerald-300/[0.12] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                    High intent
                  </span>
                </span>
                <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full w-[94%] rounded-full bg-gradient-to-r from-blue-500 to-sky-300" />
                </span>
              </button>

              <button
                type="button"
                aria-label="Open Ask Argh Tech FAQ assistant"
                onClick={openFaqAssistant}
                className="group flex w-full cursor-pointer flex-col items-start gap-3 rounded-xl border border-white/[0.12] bg-white/[0.035] p-3.5 text-left transition-colors hover:border-blue-400/50 hover:bg-blue-400/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 sm:flex-row sm:items-center sm:justify-between sm:p-4"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-400/10 text-violet-300">
                    <Sparkles size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-white">
                      AI FAQ assistant
                    </span>
                    <span className="mt-1 block text-xs text-slate-300">
                      Helpful answers, human handoff
                    </span>
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-emerald-300/[0.12] px-2.5 py-1 text-[10px] font-semibold text-emerald-100">
                  <ShieldCheck size={12} aria-hidden="true" />
                  24/7 Safe Mode Active
                </span>
              </button>
            </div>

            <div className="flex flex-col items-start gap-3 border-t border-white/[0.08] bg-white/[0.025] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <span className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Check
                  size={15}
                  aria-hidden="true"
                  className="shrink-0 text-sky-300"
                />
                Lead logged automatically
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/35 bg-emerald-300/[0.12] px-3 py-1.5 text-[11px] font-semibold text-emerald-100">
                <BellRing size={14} aria-hidden="true" />
                Instant Alert Sent
              </span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
