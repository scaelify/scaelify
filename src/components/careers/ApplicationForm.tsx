"use client";

import { useEffect } from "react";
import { Send } from "lucide-react";
import { Honeypot, SelectField, TextArea, TextField } from "@/components/forms/Fields";
import FormNotice from "@/components/forms/FormNotice";
import { useEnquiry } from "@/components/forms/useEnquiry";
import { Button } from "@/components/ui/Button";
import { OPEN_APPLICATION, openPositions } from "@/data/careers";
import { useApplication } from "./ApplicationContext";

const EMPTY = { name: "", email: "", phone: "", role: "", link: "", details: "", website: "" };
const roles = [...openPositions.map(({ id, title }) => ({ value: id, label: title })), { value: OPEN_APPLICATION, label: "Open application" }];
const roleLabel = (id: string) => roles.find((role) => role.value === id)?.label ?? "";

export default function ApplicationForm() {
  const { name, role } = useApplication();
  const { form, values, status, retryAfterSeconds, set, submit, field, kind } = useEnquiry({
    kind: "application",
    formType: "career-application",
    initial: EMPTY,
  });

  // Follow the name typed in the hero and the role picked on a card.
  /* eslint-disable react-hooks/exhaustive-deps -- only react to the shared values */
  useEffect(() => { if (name) set("name", name); }, [name]);
  useEffect(() => { if (role) set("role", roleLabel(role)); }, [role]);
  /* eslint-enable react-hooks/exhaustive-deps */

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <h2 id="apply-title" data-reveal className="display-2 !text-[clamp(2.6rem,7vw,6.6rem)]">Apply</h2>
          <p data-reveal className="mt-6 max-w-sm text-base leading-relaxed text-ink/75 md:text-lg">Keep it short. A link to your work tells us more than a cover letter, so send the piece you’re proudest of.</p>
        </div>
      </div>
      <form ref={form} onSubmit={submit} noValidate aria-labelledby="apply-title" className="lg:col-span-7">
        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
          <TextField label="Your name" autoComplete="name" {...field("name")} />
          <TextField label="Email" type="email" autoComplete="email" inputMode="email" {...field("email")} />
          <SelectField label="Role" placeholder="Choose a role" options={roles.map(({ label }) => ({ value: label, label }))} {...field("role")} />
          <TextField label="Phone" type="tel" autoComplete="tel" inputMode="tel" optional {...field("phone")} />
          <div className="sm:col-span-2">
            <TextField label="Link to your CV or portfolio" type="url" inputMode="url" placeholder="yoursite.com" hint="A website, Behance, GitHub, Google Drive or LinkedIn link. Make sure anyone with the link can open it." {...field("link")} />
          </div>
          <div className="sm:col-span-2">
            <TextArea label="Anything you’d like to add" rows={4} optional placeholder="What you’re good at, and what you’d like to get better at." {...field("details")} />
          </div>
        </div>
        <Honeypot value={values.website} onValue={(value) => set("website", value)} />
        <Button type="submit" on="paper" disabled={status === "sending"} className="mt-10">{status === "sending" ? "Sending…" : <>Send application <Send size={15} /></>}</Button>
        <FormNotice status={status} kind={kind} values={values} retryAfterSeconds={retryAfterSeconds} sentText="Your application is with us. If it’s a fit, we’ll write to the email you gave." />
      </form>
    </div>
  );
}
