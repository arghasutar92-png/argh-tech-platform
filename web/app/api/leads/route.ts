import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "node:crypto";

type Budget = "Below ₹3,000" | "₹3,000 – ₹5,000" | "Above ₹5,000";
type Timeline = "Immediate" | "Within 2 Weeks" | "Just Exploring";
type Service =
  | "Landing Page"
  | "Smart Lead-Qualifier"
  | "Restricted 24/7 AI FAQ Assistant"
  | "Auto Lead Logger"
  | "Full Package";
type LeadTier = "hot" | "warm" | "cold";

type LeadPayload = {
  name: string;
  email: string;
  phone: string;
  budget: Budget;
  timeline: Timeline;
  service: Service;
};

const allowedFields = new Set([
  "name",
  "email",
  "phone",
  "budget",
  "timeline",
  "service",
]);
const budgets = [
  "Below ₹3,000",
  "₹3,000 – ₹5,000",
  "Above ₹5,000",
] as const satisfies readonly Budget[];
const timelines = [
  "Immediate",
  "Within 2 Weeks",
  "Just Exploring",
] as const satisfies readonly Timeline[];
const services = [
  "Landing Page",
  "Smart Lead-Qualifier",
  "Restricted 24/7 AI FAQ Assistant",
  "Auto Lead Logger",
  "Full Package",
] as const satisfies readonly Service[];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d\s().-]+$/;
const scores: Record<LeadTier, number> = { hot: 90, warm: 60, cold: 20 };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf<T extends string>(
  options: readonly T[],
  value: unknown,
): value is T {
  return typeof value === "string" && options.some((option) => option === value);
}

function validateLead(value: unknown): LeadPayload | null {
  if (
    !isRecord(value) ||
    Object.keys(value).some((key) => !allowedFields.has(key))
  ) {
    return null;
  }

  const { name, email, phone, budget, timeline, service } = value;
  if (
    typeof name !== "string" ||
    name.trim().length === 0 ||
    name.trim().length > 120 ||
    typeof email !== "string" ||
    email.length > 254 ||
    !emailPattern.test(email.trim()) ||
    typeof phone !== "string" ||
    phone.length > 32 ||
    !phonePattern.test(phone.trim()) ||
    (phone.match(/\d/g)?.length ?? 0) < 7 ||
    (phone.match(/\d/g)?.length ?? 0) > 15 ||
    !isOneOf(budgets, budget) ||
    !isOneOf(timelines, timeline) ||
    !isOneOf(services, service)
  ) {
    return null;
  }

  return {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    budget,
    timeline,
    service,
  };
}

function scoreLead(lead: LeadPayload): {
  tier: LeadTier;
  score: number;
  reasons: string[];
} {
  let tier: LeadTier;
  const reasons: string[] = [];

  if (lead.budget === "Above ₹5,000" && lead.timeline === "Immediate") {
    tier = "hot";
    reasons.push("Above ₹5,000 budget and immediate timeline.");
  } else if (
    lead.timeline === "Just Exploring" ||
    lead.budget === "Below ₹3,000"
  ) {
    tier = "cold";
    if (lead.budget === "Below ₹3,000") {
      reasons.push("Budget is below ₹3,000.");
    }
    if (lead.timeline === "Just Exploring") {
      reasons.push("Timeline is just exploring.");
    }
  } else if (
    (lead.budget === "₹3,000 – ₹5,000" &&
      (lead.timeline === "Immediate" ||
        lead.timeline === "Within 2 Weeks")) ||
    (lead.budget === "Above ₹5,000" &&
      lead.timeline === "Within 2 Weeks")
  ) {
    tier = "warm";
    reasons.push("Budget and active timeline indicate a warm lead.");
  } else {
    tier = "cold";
    reasons.push("Budget or timeline does not match an active lead tier.");
  }

  return { tier, score: scores[tier], reasons };
}

function buildAlertPayload(
  lead: LeadPayload,
  tier: LeadTier,
  score: number,
  recordId: string,
) {
  const summary = [
    `New ${tier.toUpperCase()} Argh Tech lead`,
    `Name: ${lead.name}`,
    `Service: ${lead.service}`,
    `Budget: ${lead.budget}`,
    `Timeline: ${lead.timeline}`,
    `Score: ${score}`,
    `Email: ${lead.email}`,
    `Phone/WhatsApp: ${lead.phone}`,
  ].join("\n");

  return {
    event: "lead.qualified",
    record_id: recordId,
    tier,
    score,
    summary,
    whatsapp_summary_url: `https://wa.me/917063684875?text=${encodeURIComponent(summary)}`,
  };
}

function getWebhookUrl(configuredUrl: string): URL | null {
  try {
    const url = new URL(configuredUrl);
    const isLocalHost = ["127.0.0.1", "localhost", "[::1]"].includes(
      url.hostname,
    );
    if (
      url.username ||
      url.password ||
      (url.protocol !== "https:" &&
        !(process.env.NODE_ENV !== "production" &&
          url.protocol === "http:" &&
          isLocalHost))
    ) {
      return null;
    }

    return url;
  } catch {
    return null;
  }
}

function validationError(status: number, error: string) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  if (body.length > 16_384) {
    return validationError(413, "Request body is too large.");
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(body);
  } catch {
    return validationError(400, "Request body must be valid JSON.");
  }

  const lead = validateLead(parsedBody);
  if (!lead) {
    return validationError(400, "Please provide valid lead details.");
  }

  const qualification = scoreLead(lead);
  const recordId = randomUUID();
  const createdAt = new Date().toISOString();
  const alertPayload =
    qualification.tier === "hot" || qualification.tier === "warm"
      ? buildAlertPayload(
          lead,
          qualification.tier,
          qualification.score,
          recordId,
        )
      : null;

  console.info(
    JSON.stringify({
      event: "lead.qualified",
      record_id: recordId,
      created_at: createdAt,
      lead,
      qualification,
    }),
  );

  let webhookForwarded: boolean | null = null;
  let webhookWarning: string | null = null;
  const configuredWebhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (configuredWebhookUrl && alertPayload) {
    const webhookUrl = getWebhookUrl(configuredWebhookUrl);
    if (!webhookUrl) {
      webhookForwarded = false;
      webhookWarning =
        "Lead logged, but webhook forwarding was skipped because LEAD_WEBHOOK_URL must be a valid HTTPS URL.";
    } else {
      try {
        const webhookResponse = await fetch(webhookUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(alertPayload),
          cache: "no-store",
          signal: AbortSignal.timeout(8_000),
        });
        webhookForwarded = webhookResponse.ok;
        if (!webhookResponse.ok) {
          webhookWarning = "Lead logged, but webhook forwarding failed.";
          console.error(
            JSON.stringify({
              event: "lead.webhook_failed",
              record_id: recordId,
              status: webhookResponse.status,
            }),
          );
        }
      } catch (error) {
        webhookForwarded = false;
        webhookWarning = "Lead logged, but webhook forwarding failed.";
        console.error(
          JSON.stringify({
            event: "lead.webhook_failed",
            record_id: recordId,
            error: error instanceof Error ? error.name : "UnknownError",
          }),
        );
      }
    }
  }

  return NextResponse.json(
    {
      ok: true,
      logged: true,
      duplicate: false,
      record_id: recordId,
      tier: qualification.tier,
      score: qualification.score,
      reasons: qualification.reasons,
      alert_payload: alertPayload,
      webhook_forwarded: webhookForwarded,
      webhook_warning: webhookWarning,
    },
    { status: 201 },
  );
}
