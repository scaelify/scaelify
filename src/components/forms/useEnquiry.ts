"use client";

import { useRef, useState } from "react";
import { sendEnquiry, validate, type EnquiryFormType, type EnquiryKind, type Errors, type SendResult, type Values } from "@/lib/enquiry";

export type FormStatus = "idle" | "sending" | "invalid" | SendResult["status"];

type Options = { kind: EnquiryKind; formType: EnquiryFormType; initial: Values; extraRules?: Parameters<typeof validate>[2] };

/** State, validation and sending for any enquiry form. */
export function useEnquiry({ kind, formType, initial, extraRules }: Options) {
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [retryAfterSeconds, setRetryAfterSeconds] = useState<number>();

  const set = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const { [name]: _cleared, ...rest } = current;
      return rest;
    });
    setRetryAfterSeconds(undefined);
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const check = (name: string) => {
    if (!values[name]?.trim()) return;
    const message = validate(kind, values, extraRules)[name];
    if (message) setErrors((current) => ({ ...current, [name]: message }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    const found = validate(kind, values, extraRules);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("invalid");
      const field = form.current?.elements.namedItem(first);
      const target = field instanceof RadioNodeList ? field[0] : field;
      if (target instanceof HTMLElement) target.focus();
      return;
    }
    setStatus("sending");
    const result = await sendEnquiry(kind, formType, values);
    if (result.status === "invalid") setErrors(result.errors);
    if (result.status === "rate_limited") setRetryAfterSeconds(result.retryAfterSeconds);
    setStatus(result.status);
    if (result.status === "sent") setValues({ ...initial });
  };

  const field = (name: string) => ({
    name,
    value: values[name] ?? "",
    error: errors[name],
    onValue: (value: string) => set(name, value),
    onCheck: () => check(name),
  });

  return { form, values, errors, status, retryAfterSeconds, set, submit, field, kind };
}
