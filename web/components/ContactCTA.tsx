import { MapPin, MessageCircle, PhoneCall } from "lucide-react";

const bookCallUrl =
  "https://wa.me/917063684875?text=Hi%20Argh%20Tech,%20I%20would%20like%20to%20book%20a%20call%20about%20a%20project.";
const whatsappUrl =
  "https://wa.me/917063684875?text=Hi%20Argh%20Tech,%20I%20would%20like%20to%20discuss%20a%20project.";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#0B1120] px-5 py-20 sm:px-8 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,rgba(37,99,235,0.2),transparent_58%)]"
      />
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-center shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-12 lg:p-16">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-3.5 py-2 text-xs font-medium text-sky-200 sm:text-sm">
          <MapPin size={15} className="text-[#38BDF8]" aria-hidden="true" />
          Purba Devipur, South 24 Parganas, West Bengal
        </div>

        <h2 className="mt-7 text-3xl leading-tight font-bold tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
          Ready to Automate Your Lead Generation?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
          Let&apos;s build a fast landing page backed by smart filtering,
          safe AI FAQ answers, and instant lead alerts.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={bookCallUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-blue-950/40 transition-colors hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            <PhoneCall size={17} aria-hidden="true" />
            Book a Call
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/[0.07] px-6 py-3 text-sm font-semibold text-emerald-200 transition-colors hover:border-emerald-300/50 hover:bg-emerald-400/[0.12]"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Message on WhatsApp
          </a>
        </div>

        <p className="mt-6 text-sm text-slate-500">
          WhatsApp: +91 7063684875 <span aria-hidden="true">•</span> Fast
          response
        </p>
      </div>
    </section>
  );
}
