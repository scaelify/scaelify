"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, CircleAlert, CircleCheck, Copy } from "lucide-react";
import { site } from "@/data/content";
import { messageFor, subjectFor, type EnquiryKind, type Values } from "@/lib/enquiry";
import type { FormStatus } from "./useEnquiry";

type Props = { status: FormStatus; kind: EnquiryKind; values: Values; retryAfterSeconds?: number; sentText: string };

/** Says exactly what happened to the message, and what to do if it didn't go. */
export default function FormNotice({ status, kind, values, retryAfterSeconds, sentText }: Props) {
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Validation errors move focus to the field instead, so only results scroll into view.
  useEffect(() => {
    if (["sent", "failed", "unavailable", "rate_limited"].includes(status)) box.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${subjectFor(kind, values)}\n\n${messageFor(kind, values)}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch { setCopied(false); }
  };

  const recoverable = status === "failed" || status === "unavailable" || status === "rate_limited";
  const Icon = status === "sent" ? CircleCheck : CircleAlert;
  const retryMinutes = Math.max(1, Math.ceil((retryAfterSeconds ?? 60) / 60));
  const copyText: Partial<Record<FormStatus, [string, string]>> = {
    sent: ["Sent.", sentText],
    invalid: ["Not sent yet.", "A few fields need another look. They’re marked above."],
    failed: ["Not sent.", "Something went wrong on the way. Your message is still here: try again, or copy it and send it to us directly."],
    unavailable: ["Not sent.", "This form isn’t connected to our inbox yet. Copy your message and send it to us on one of the channels below."],
    rate_limited: ["Please wait.", `To help prevent spam, please try again in about ${retryMinutes} minute${retryMinutes === 1 ? "" : "s"}.`],
  };
  const text = copyText[status];

  return (
    <div ref={box} role={status === "sent" ? "status" : "alert"} aria-atomic="true">
      {text && (
        <div className="mt-8 notice rounded-2xl p-5 text-base leading-relaxed">
          <p className="flex items-start gap-3"><Icon className="mt-0.5 shrink-0" size={20} aria-hidden="true" /><span><strong>{text[0]}</strong> {text[1]}</span></p>
          {recoverable && (
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 pl-8 text-sm font-semibold">
              <button type="button" onClick={copy} className="inline-flex items-center gap-2 py-1 underline underline-offset-4">{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Copied" : "Copy message"}</button>
              {site.contactEmail && <a href={`mailto:${site.contactEmail}`} className="py-1 underline underline-offset-4">{site.contactEmail}</a>}
              {site.socials.filter((s) => s.label !== "Behance").map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-1 underline underline-offset-4">{s.label}<ArrowUpRight size={14} /></a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
