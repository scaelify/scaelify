import { NextResponse } from "next/server";
import { openPositions } from "@/data/careers";
import { budgetOptions, serviceOptions } from "@/data/contact";
import {
  htmlMessageFor,
  isValidEmail,
  messageFor,
  projectEnquiryRules,
  rules,
  subjectFor,
  validate,
  type EnquiryFormType,
  type EnquiryKind,
  type Values,
} from "@/lib/enquiry";
import { checkEnquiryRateLimit } from "@/lib/enquiryRateLimit";

export const runtime = "nodejs";

const TIMEOUT = 10_000;
const MAX_BODY_BYTES = 20_000;
const FORM_TYPES: Record<EnquiryKind, EnquiryFormType[]> = {
  project: ["quick-contact", "project-enquiry"],
  application: ["career-application"],
};

class InvalidBodyError extends Error {
  constructor(readonly status: 400 | 413) {
    super();
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readJsonBody(request: Request): Promise<unknown> {
  const contentLength = request.headers.get("content-length");
  if (contentLength) {
    if (!/^\d+$/.test(contentLength)) throw new InvalidBodyError(400);
    if (Number(contentLength) > MAX_BODY_BYTES) throw new InvalidBodyError(413);
  }

  const reader = request.body?.getReader();
  if (!reader) throw new InvalidBodyError(400);

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      throw new InvalidBodyError(413);
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) as unknown;
  } catch {
    throw new InvalidBodyError(400);
  }
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const direct = request.headers.get("x-real-ip")?.trim();
  return (forwarded || direct || "unknown").slice(0, 128);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ status: "forbidden" }, { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ status: "invalid" }, { status: 415 });
  }

  let body: unknown;
  try {
    body = await readJsonBody(request);
  } catch (error) {
    const status = error instanceof InvalidBodyError ? error.status : 400;
    return NextResponse.json({ status: "invalid" }, { status });
  }
  if (!isRecord(body) || (body.kind !== "project" && body.kind !== "application")) {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }

  const kind: EnquiryKind = body.kind;
  const formType = body.formType;
  if (typeof formType !== "string" || !FORM_TYPES[kind].includes(formType as EnquiryFormType)) {
    return NextResponse.json({ status: "invalid" }, { status: 400 });
  }

  // Bots tend to fill the visually-hidden website field; do not send those submissions.
  if (body.website !== undefined && typeof body.website !== "string") {
    return NextResponse.json({ status: "invalid" }, { status: 422 });
  }
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ status: "sent" });
  }

  const values: Values = {};
  const fieldErrors: Record<string, string> = {};
  for (const field of Object.keys(rules[kind])) {
    const value = body[field];
    if (value === undefined) {
      values[field] = "";
    } else if (typeof value === "string") {
      values[field] = value.trim();
    } else {
      fieldErrors[field] = "Enter this value as text.";
    }
  }

  Object.assign(
    fieldErrors,
    validate(kind, values, formType === "project-enquiry" ? projectEnquiryRules : {}),
  );
  if (kind === "project") {
    if (values.service && !serviceOptions.includes(values.service)) {
      fieldErrors.service = "Choose a service from the list.";
    }
    if (values.budget && !budgetOptions.includes(values.budget)) {
      fieldErrors.budget = "Choose a budget from the list.";
    }
  } else {
    const allowedRoles = [...openPositions.map(({ title }) => title), "Open application"];
    if (values.role && !allowedRoles.includes(values.role)) {
      fieldErrors.role = "Choose an available role.";
    }
  }
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ status: "invalid", errors: fieldErrors }, { status: 422 });
  }

  let rateLimit;
  try {
    rateLimit = await checkEnquiryRateLimit(clientIp(request));
  } catch (error) {
    console.error("[enquiry] rate limiter unavailable:", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ status: "failed" }, { status: 503 });
  }
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { status: "rate_limited", retryAfterSeconds: rateLimit.retryAfterSeconds },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const enquiryTo = process.env.ENQUIRY_TO?.trim();
  const enquiryFrom = process.env.ENQUIRY_FROM?.trim();
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  const hostedEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim();
  const hasSomeResendConfig = Boolean(resendApiKey || enquiryTo || enquiryFrom);
  if (!hostedEndpoint && hasSomeResendConfig && !(resendApiKey && enquiryTo && enquiryFrom)) {
    return NextResponse.json({ status: "not_configured" }, { status: 503 });
  }
  if (!hostedEndpoint && !(resendApiKey && enquiryTo && enquiryFrom) && !webhookUrl) {
    return NextResponse.json({ status: "not_configured" }, { status: 503 });
  }

  if (!hostedEndpoint && resendApiKey && enquiryTo && enquiryFrom) {
    const fromAddress = enquiryFrom.match(/<([^<>]+)>/)?.[1] ?? enquiryFrom;
    if (
      !isValidEmail(enquiryTo)
      || !isValidEmail(fromAddress)
      || /[\r\n]/.test(enquiryFrom)
    ) {
      console.error("[enquiry] invalid Resend sender or recipient configuration");
      return NextResponse.json({ status: "not_configured" }, { status: 503 });
    }
  }

  const subject = subjectFor(kind, values);
  try {
    let response: Response;
    if (hostedEndpoint) {
      response = await fetch(hostedEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, formType, subject, ...values, receivedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(TIMEOUT),
      });
    } else if (resendApiKey && enquiryTo && enquiryFrom) {
      response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: enquiryFrom,
          to: [enquiryTo],
          reply_to: values.email,
          subject,
          text: messageFor(kind, values),
          html: htmlMessageFor(kind, values),
        }),
        signal: AbortSignal.timeout(TIMEOUT),
      });
    } else if (webhookUrl) {
      response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, formType, subject, ...values, receivedAt: new Date().toISOString() }),
        signal: AbortSignal.timeout(TIMEOUT),
      });
    } else {
      return NextResponse.json({ status: "not_configured" }, { status: 503 });
    }

    if (!response.ok) {
      console.error("[enquiry] delivery service returned HTTP", response.status);
      return NextResponse.json({ status: "failed" }, { status: 502 });
    }
    return NextResponse.json({ status: "sent" });
  } catch (error) {
    console.error("[enquiry] delivery request failed:", error instanceof Error ? error.name : "unknown error");
    return NextResponse.json({ status: "failed" }, { status: 502 });
  }
}
