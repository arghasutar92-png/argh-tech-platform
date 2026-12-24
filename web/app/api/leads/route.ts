import { NextResponse, type NextRequest } from "next/server";

type LeadPayload = {
  name: string;
  email: string;
  phone: string;
  budget: "Below ₹3,000" | "₹3,000 – ₹5,000" | "Above ₹5,000";
  timeline: "Immediate" | "Within 2 Weeks" | "Just Exploring";
  service:
    | "Landing Page"
    | "Smart Lead-Qualifier"
    | "Restricted 24/7 AI FAQ Assistant"
    | "Auto Lead Logger"
    | "Full Package";
};

type LeadTier = "hot" | "warm" | "cold";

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
] as const satisfies readonly LeadPayload["budget"][];
const timelines = [
  "Immediate",
  "Within 2 Weeks",
  "Just Exploring",
] as const satisfies readonly LeadPayload["timeline"][];
const services = [
  "Landing Page",
  "Smart Lead-Qualifier",
  "Restricted 24/7 AI FAQ Assistant",
  "Auto Lead Logger",
  "Full Package",
] as const satisfies readonly LeadPayload["service"][];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d\s().-]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOneOf<T extends string>(
  options: readonly T[],
  value: unknown,
): value is T {
  return typeof value === "string" && options.some((option) => option === value);
}

function isLeadTier(value: unknown): value is LeadTier {
  return value === "hot" || value === "warm" || value === "cold";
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

function getServerEndpoint(
  configuredUrl: string,
  path: string | null,
  allowLocalHttp: boolean,
): URL | null {
  try {
    const url = new URL(configuredUrl);
    const isLocalHost = ["127.0.0.1", "localhost", "[::1]"].includes(
      url.hostname,
    );
    if (
      url.username ||
      url.password ||
      (url.protocol !== "https:" &&
        !(allowLocalHttp && url.protocol === "http:" && isLocalHost))
    ) {
      return null;
    }

    return path === null ? url : new URL(path, url.origin);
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

  const backendBaseUrl =
    process.env.LEAD_BACKEND_URL ?? "http://127.0.0.1:8000";
  const backendUrl = getServerEndpoint(
    backendBaseUrl,
    "/api/leads/qualify-and-log",
    true,
  );
  if (!backendUrl) {
    return validationError(500, "Lead backend URL configuration is invalid.");
  }

  let backendResponse: Response;
  try {
    backendResponse = await fetch(backendUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
  } catch (error) {
    console.error(
      "Lead backend request failed:",
      error instanceof Error ? error.name : "UnknownError",
    );
    return validationError(503, "Lead logging is temporarily unavailable.");
  }

  let backendResult: unknown;
  try {
    backendResult = await backendResponse.json();
  } catch {
    return validationError(502, "Lead backend returned an invalid response.");
  }

  if (!backendResponse.ok) {
    const detail =
      isRecord(backendResult) && typeof backendResult.detail === "string"
        ? backendResult.detail
        : "Lead backend could not log this submission.";
    return validationError(
      backendResponse.status >= 400 && backendResponse.status < 500
        ? backendResponse.status
        : 502,
      detail,
    );
  }

  if (
    !isRecord(backendResult) ||
    backendResult.ok !== true ||
    typeof backendResult.logged !== "boolean" ||
    typeof backendResult.duplicate !== "boolean" ||
    !isLeadTier(backendResult.tier) ||
    typeof backendResult.score !== "number"
  ) {
    return validationError(502, "Lead backend returned an invalid response.");
  }

  const tier = backendResult.tier;
  const alertPayload = isRecord(backendResult.alert_payload)
    ? backendResult.alert_payload
    : null;
  let webhookForwarded: boolean | null = null;
  let webhookWarning: string | null = null;
  const configuredWebhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (configuredWebhookUrl && alertPayload) {
    const webhookUrl = getServerEndpoint(
      configuredWebhookUrl,
      null,
      true,
    );
    if (!webhookUrl) {
      webhookForwarded = false;
      webhookWarning =
        "Webhook forwarding skipped because LEAD_WEBHOOK_URL must use HTTPS (HTTP is allowed for localhost).";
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
        }
      } catch (error) {
        console.error(
          "Lead webhook request failed:",
          error instanceof Error ? error.name : "UnknownError",
        );
        webhookForwarded = false;
        webhookWarning = "Lead logged, but webhook forwarding failed.";
      }
    }
  }

  return NextResponse.json(
    {
      ok: true,
      logged: backendResult.logged,
      duplicate: backendResult.duplicate,
      tier,
      score: backendResult.score,
      alert_payload: alertPayload,
      webhook_forwarded: webhookForwarded,
      webhook_warning: webhookWarning,
    },
    { status: backendResult.duplicate ? 200 : 201 },
  );
}
