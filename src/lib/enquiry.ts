/* ------------------------------------------------------------------ */
/*  Everything the forms share: field rules, message text and sending. */
/*  The same rules run in the browser and in /api/enquiry.             */
/* ------------------------------------------------------------------ */

export type EnquiryKind = "project" | "application";
export type EnquiryFormType = "quick-contact" | "project-enquiry" | "career-application";
export type Values = Record<string, string>;
export type Errors = Record<string, string>;

type Rule = { label: string; required?: string; type?: "email" | "url"; min?: number; max?: number };

export const projectEnquiryRules = {
  service: { required: "Pick the closest one. “Not sure yet” is fine." },
  details: { required: "Tell us a little about the project.", min: 15 },
} satisfies Record<string, Partial<Rule>>;

export const rules: Record<EnquiryKind, Record<string, Rule>> = {
  project: {
    name: { label: "Name", required: "Tell us your name.", max: 120 },
    email: { label: "Email", required: "We need an email address to reply to.", type: "email", max: 200 },
    company: { label: "Company", max: 160 },
    service: { label: "Service", max: 200 },
    budget: { label: "Budget", max: 80 },
    details: { label: "Project details", max: 5000 },
  },
  application: {
    name: { label: "Name", required: "Tell us your name.", max: 120 },
    email: { label: "Email", required: "We need an email address to reply to.", type: "email", max: 200 },
    phone: { label: "Phone", max: 40 },
    role: { label: "Role", required: "Choose a role, or pick open application.", max: 120 },
    link: { label: "CV or portfolio link", required: "Add a link to your CV, portfolio or profile.", type: "url", max: 500 },
    details: { label: "Message", max: 5000 },
  },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const isValidEmail = (value: string) => EMAIL.test(value);

const isUrl = (value: string) => {
  try { return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).hostname.includes("."); }
  catch { return false; }
};

export function validate(kind: EnquiryKind, values: Values, extra: Record<string, Partial<Rule>> = {}): Errors {
  const errors: Errors = {};
  for (const [field, base] of Object.entries(rules[kind])) {
    const rule = { ...base, ...extra[field] };
    const value = (values[field] ?? "").trim();
    if (!value) { if (rule.required) errors[field] = rule.required; continue; }
    if (rule.type === "email" && !isValidEmail(value)) errors[field] = "That email doesn’t look right. Check it and try again.";
    else if (rule.type === "url" && !isUrl(value)) errors[field] = "That link doesn’t look right. It should look like yoursite.com/work.";
    else if (rule.min && value.length < rule.min) errors[field] = `A little more, please: at least ${rule.min} characters.`;
    else if (rule.max && value.length > rule.max) errors[field] = `Keep this under ${rule.max} characters.`;
  }
  return errors;
}

export const subjectFor = (kind: EnquiryKind, v: Values) =>
  (kind === "application" ? `Application: ${v.role} — ${v.name}` : `New project enquiry — ${v.name}${v.company ? ` (${v.company})` : ""}`).replace(/[\r\n]+/g, " ");

/** Plain-text version used for email bodies, mailto links and "copy". */
export const messageFor = (kind: EnquiryKind, v: Values) =>
  Object.entries(rules[kind])
    .filter(([field]) => v[field]?.trim())
    .map(([field, rule]) => (field === "details" ? `\n${v[field].trim()}` : `${rule.label}: ${v[field].trim()}`))
    .join("\n");

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  })[character] ?? character);

export function htmlMessageFor(kind: EnquiryKind, v: Values) {
  const rows = Object.entries(rules[kind])
    .filter(([field]) => v[field]?.trim())
    .map(([field, rule]) => {
      const value = escapeHtml(v[field].trim());
      return `<tr>
        <th align="left" valign="top" style="padding:12px 16px;border-bottom:1px solid #e8e5de;color:#62615d;font-size:13px;font-weight:600;text-align:left;">${escapeHtml(rule.label)}</th>
        <td style="padding:12px 16px;border-bottom:1px solid #e8e5de;color:#171717;font-size:14px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;">${value}</td>
      </tr>`;
    })
    .join("");
  const title = kind === "application" ? "New job application" : "New project enquiry";
  const subtitle = kind === "application" ? "A candidate has submitted an application." : "A potential client has sent a project enquiry.";

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:32px 16px;background:#f3f1ec;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e8e5de;border-radius:12px;overflow:hidden;">
      <tr><td style="padding:24px 28px;background:#070B0D;color:#EDEAE2;border-bottom:4px solid #F49432;">
        <p style="margin:0 0 8px;color:#F49432;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">SCAELIFY · ${kind === "application" ? "Careers" : "Contact"}</p>
        <h1 style="margin:0;font-size:24px;line-height:1.3;">${title}</h1>
        <p style="margin:8px 0 0;color:#c9c7c1;font-size:14px;line-height:1.5;">${subtitle}</p>
      </td></tr>
      <tr><td style="padding:20px 12px 28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">${rows}</table>
        <p style="margin:20px 16px 0;color:#77736d;font-size:12px;line-height:1.5;">Reply to this email to respond directly to the sender.</p>
      </td></tr>
    </table>
  </body>
</html>`;
}

export type SendResult =
  | { status: "sent" }          // a server confirmed it accepted the message
  | { status: "unavailable" }   // nothing is connected; the visitor still has the text
  | { status: "failed" }
  | { status: "rate_limited"; retryAfterSeconds: number }
  | { status: "invalid"; errors: Errors };

/**
 * Submissions always go through /api/enquiry, which validates and rate-limits
 * them before selecting Resend or one of the configured delivery fallbacks.
 */
export async function sendEnquiry(kind: EnquiryKind, formType: EnquiryFormType, values: Values): Promise<SendResult> {
  try {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ kind, formType, ...values }),
    });

    const result = await response.json() as {
      status?: string;
      errors?: unknown;
      retryAfterSeconds?: unknown;
    };
    if (result.status === "sent" && response.ok) return { status: "sent" };
    if (result.status === "not_configured") return { status: "unavailable" };
    if (result.status === "rate_limited" && response.status === 429) {
      const headerValue = Number(response.headers.get("Retry-After"));
      const bodyValue = Number(result.retryAfterSeconds);
      return {
        status: "rate_limited",
        retryAfterSeconds: Number.isFinite(bodyValue) && bodyValue > 0
          ? bodyValue
          : Number.isFinite(headerValue) && headerValue > 0 ? headerValue : 60,
      };
    }
    if (result.status === "invalid" && response.status === 422 && result.errors
      && typeof result.errors === "object" && !Array.isArray(result.errors)
      && Object.values(result.errors).every((message) => typeof message === "string")) {
      return { status: "invalid", errors: result.errors as Errors };
    }
  } catch {
    return { status: "failed" };
  }
  return { status: "failed" };
}
