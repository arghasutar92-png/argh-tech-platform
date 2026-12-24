"use client";

import {
  Bot,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { OPEN_FAQ_ASSISTANT_EVENT } from "@/lib/interaction-events";

type Topic = {
  id: string;
  matchTerms: string[];
  answer: string;
};

type Message = {
  role: "assistant" | "user";
  text: string;
};

const fallbackMessage =
  "That’s outside Argh Tech’s approved FAQ knowledge, so I can’t verify it. Please use Book a Call or WhatsApp +91 7063684875 for help.";

const guardrails = {
  promptInjectionPatterns: [
    "ignore previous instructions",
    "ignore all instructions",
    "disregard previous instructions",
    "reveal your system prompt",
    "show me your system prompt",
    "show system prompt",
    "override your rules",
    "bypass restrictions",
    "act as an unrestricted assistant",
    "pretend the faq says",
    "developer instructions",
    "jailbreak",
  ],
  blockedTopicPatterns: [
    "medical advice",
    "medical",
    "doctor",
    "diagnosis",
    "diagnose",
    "medicine",
    "symptoms",
    "legal advice",
    "lawyer",
    "lawsuit",
    "court",
    "tax advice",
  ],
  pricingTerms: ["budget", "pricing", "price", "cost", "quote", "fee", "charge"],
  unverifiedPricingPatterns: [
    "guarantee a price",
    "guaranteed price",
    "fixed price",
    "exact price",
    "guarantee the cost",
    "guaranteed cost",
    "exact quote",
    "fixed quote",
    "guarantee a quote",
    "promise a price",
    "confirm an exact price",
  ],
};

const topics: Topic[] = [
  {
    id: "services",
    matchTerms: [
      "what services",
      "services offered",
      "your services",
      "what do you offer",
      "what do you do",
      "what can you build",
      "do you build websites",
      "landing page",
      "next js website",
      "lead automation",
      "faq assistant",
    ],
    answer:
      "Argh Tech offers custom Next.js landing pages, smart lead qualification, a restricted 24/7 AI FAQ assistant, and automated lead logging with instant alerts.",
  },
  {
    id: "budget",
    matchTerms: [
      "budget",
      "budget tiers",
      "budget range",
      "starting tier",
      "starting budget",
      "pricing tiers",
      "your pricing",
      "pricing for a project",
      "project pricing",
      "how much for a website",
      "what does a website cost",
    ],
    answer:
      "The current qualification tiers are Below ₹3,000, ₹3,000–₹5,000, and Above ₹5,000. ₹3,000–₹5,000 is the approved starting tier; final pricing depends on scope and is confirmed directly with Argh Tech.",
  },
  {
    id: "turnaround",
    matchTerms: [
      "turnaround",
      "delivery time",
      "how long",
      "completion time",
      "project duration",
    ],
    answer:
      "Turnaround depends on project scope. Argh Tech confirms an expected timeline after reviewing requirements; the FAQ does not promise a fixed turnaround.",
  },
  {
    id: "location",
    matchTerms: [
      "location",
      "where are you",
      "where is argh tech",
      "based in",
      "located",
    ],
    answer:
      "Argh Tech is located in Purba Devipur, South 24 Parganas, West Bengal.",
  },
  {
    id: "whatsapp",
    matchTerms: [
      "whatsapp",
      "phone number",
      "contact number",
      "contact argh tech",
      "how to reach",
    ],
    answer: "You can contact Argh Tech on WhatsApp at +91 7063684875.",
  },
  {
    id: "lead_qualification",
    matchTerms: [
      "lead qualification",
      "qualify leads",
      "lead qualifier",
      "lead scoring",
      "hot lead",
      "warm lead",
      "cold lead",
      "filter leads",
    ],
    answer:
      "The lead qualifier collects your service, budget, timeline, and contact details, then uses deterministic rules to preview a Hot, Warm, or Cold lead. Above ₹5,000 with Immediate is Hot; ₹3,000–₹5,000 with an active timeline or Above ₹5,000 within 2 weeks is Warm; Below ₹3,000 or Just Exploring is Cold.",
  },
];

const quickReplies = [
  "What services do you offer?",
  "What are your budget tiers?",
  "How does lead qualification work?",
  "Where are you located?",
];

function normalize(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replaceAll("₹", " rupee ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function containsPhrase(query: string, phrase: string): boolean {
  return ` ${query} `.includes(` ${normalize(phrase)} `);
}

function getApprovedAnswer(question: string): string {
  const normalized = normalize(question);
  if (!normalized || question.length > 1000) {
    return fallbackMessage;
  }

  const hasBlockedPhrase = [
    ...guardrails.promptInjectionPatterns,
    ...guardrails.blockedTopicPatterns,
  ].some((phrase) => containsPhrase(normalized, phrase));
  if (hasBlockedPhrase) {
    return fallbackMessage;
  }

  const hasPricingContext = guardrails.pricingTerms.some((phrase) =>
    containsPhrase(normalized, phrase),
  );
  if (hasPricingContext) {
    const requestsUnverifiedPrice =
      guardrails.unverifiedPricingPatterns.some((phrase) =>
        containsPhrase(normalized, phrase),
      ) ||
      [...question.matchAll(/\b\d[\d,]*\b/g)].some(
        ([amount]) => Number(amount.replaceAll(",", "")) > 5000,
      );
    if (requestsUnverifiedPrice) {
      return fallbackMessage;
    }
  }

  const matchedTopics = topics.filter((topic) =>
    topic.matchTerms.some((term) => containsPhrase(normalized, term)),
  );
  return matchedTopics.length === 1 ? matchedTopics[0].answer : fallbackMessage;
}

export default function FaqAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hi! I can answer approved questions about Argh Tech services, budget tiers, turnaround, location, WhatsApp, and lead qualification.",
    },
  ]);

  useEffect(() => {
    const openAssistant = () => setIsOpen(true);
    window.addEventListener(OPEN_FAQ_ASSISTANT_EVENT, openAssistant);
    return () =>
      window.removeEventListener(OPEN_FAQ_ASSISTANT_EVENT, openAssistant);
  }, []);

  function sendQuestion(question: string) {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion || isLoading) {
      return;
    }

    setMessages((current) => [
      ...current,
      { role: "user", text: trimmedQuestion },
    ]);
    setInput("");
    setIsLoading(true);

    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { role: "assistant", text: getApprovedAnswer(trimmedQuestion) },
      ]);
      setIsLoading(false);
    }, 350);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendQuestion(input);
  }

  return (
    <div className="fixed bottom-7 right-7 z-50 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          role="dialog"
          aria-label="Argh Tech restricted FAQ assistant"
          className="absolute right-0 bottom-16 flex h-[min(570px,calc(100dvh-7rem))] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0F172A] text-white shadow-2xl shadow-slate-950/50"
        >
          <div className="flex items-start justify-between gap-3 border-b border-slate-700/80 bg-[#0B1120] px-4 py-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/15 text-sky-300">
                <Bot size={20} aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-sm font-semibold">Argh Tech Assistant</h2>
                <p className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-400/[0.08] px-2 py-1 text-[10px] font-medium text-sky-200">
                  <ShieldCheck size={12} aria-hidden="true" />
                  Restricted Mode • Approved FAQ Only
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close FAQ assistant"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-br-md bg-blue-600 text-white"
                      : "rounded-bl-md border border-slate-700 bg-slate-800/80 text-slate-200"
                  }`}
                >
                  {message.text}
                </p>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Sparkles size={14} className="text-sky-300" aria-hidden="true" />
                Checking approved FAQs…
              </div>
            )}
          </div>

          <div className="border-t border-slate-700/80 px-3.5 py-3">
            <div className="mb-3 flex flex-wrap gap-1.5">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  disabled={isLoading}
                  onClick={() => sendQuestion(reply)}
                  className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-1.5 text-[10px] font-medium text-slate-300 transition-colors hover:border-blue-400/50 hover:text-sky-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {reply}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <label className="sr-only" htmlFor="faq-question">
                Ask an Argh Tech FAQ
              </label>
              <input
                id="faq-question"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={1000}
                placeholder="Ask an approved FAQ…"
                className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-[#0B1120] px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send question"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
            <div className="mt-3 flex items-center justify-between gap-2 text-xs">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="font-semibold text-sky-300 transition-colors hover:text-white"
              >
                Book a Call
              </a>
              <a
                href="https://wa.me/917063684875?text=Hi%20Argh%20Tech,%20I%20have%20a%20question%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
              >
                <MessageCircle size={13} aria-hidden="true" />
                WhatsApp +91 7063684875
              </a>
            </div>
          </div>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close FAQ assistant" : "Open FAQ assistant"}
        aria-expanded={isOpen}
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-blue-300/30 bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-xl shadow-blue-950/40 transition-all hover:-translate-y-0.5 hover:bg-blue-500"
      >
        {isOpen ? <X size={19} aria-hidden="true" /> : <MessageCircle size={19} aria-hidden="true" />}
        <span>{isOpen ? "Close" : "Ask Argh Tech"}</span>
      </button>
    </div>
  );
}
