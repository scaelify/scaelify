"use client";

import { useEffect } from "react";
import { Send } from "lucide-react";
import { Choices, Honeypot, TextArea, TextField } from "@/components/forms/Fields";
import FormNotice from "@/components/forms/FormNotice";
import { useEnquiry } from "@/components/forms/useEnquiry";
import { projectEnquiryRules } from "@/lib/enquiry";
import { Button } from "@/components/ui/Button";
import { budgetOptions, serviceOptions } from "@/data/contact";
import { services } from "@/data/services";

const EMPTY = { name: "", email: "", company: "", service: "", budget: "", details: "", website: "" };

/* The full form asks for more than the short one on the homepage. */
export default function ProjectForm() {
  const { form, values, status, retryAfterSeconds, set, submit, field, kind } = useEnquiry({
    kind: "project",
    formType: "project-enquiry",
    initial: EMPTY,
    extraRules: projectEnquiryRules,
  });

  // Links from /services arrive as /contact?service=brand-strategy
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const match = services.find((service) => service.slug === slug);
    if (match) set("service", match.title);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read the URL once
  }, []);

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label="Project enquiry" className="space-y-11">
      <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <TextField label="Your name" autoComplete="name" {...field("name")} />
        <TextField label="Email" type="email" autoComplete="email" inputMode="email" {...field("email")} />
        <div className="sm:col-span-2"><TextField label="Company or brand" autoComplete="organization" optional {...field("company")} /></div>
      </div>
      <Choices label="What do you need help with?" options={serviceOptions} {...field("service")} />
      <Choices label="Budget" options={budgetOptions} optional {...field("budget")} />
      <TextArea label="About the project" rows={5} placeholder="What you’re making, who it’s for, and when it needs to be ready." {...field("details")} />
      <Honeypot value={values.website} onValue={(value) => set("website", value)} />
      <div>
        <Button type="submit" on="paper" disabled={status === "sending"}>{status === "sending" ? "Sending…" : <>Send enquiry <Send size={15} /></>}</Button>
        <FormNotice status={status} kind={kind} values={values} retryAfterSeconds={retryAfterSeconds} sentText="We’ve got it. We’ll reply to the email you gave us." />
      </div>
    </form>
  );
}
