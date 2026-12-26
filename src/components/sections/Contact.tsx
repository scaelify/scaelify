"use client";
import { ArrowUpRight, Send } from "lucide-react";
import { Honeypot } from "@/components/forms/Fields";
import FormNotice from "@/components/forms/FormNotice";
import { useEnquiry } from "@/components/forms/useEnquiry";
import { site } from "@/data/content";

const EMPTY = { name: "", company: "", email: "", details: "", website: "" };

export default function Contact() {
  const { form, values, errors, status, retryAfterSeconds, set, submit, kind } = useEnquiry({
    kind: "project",
    formType: "quick-contact",
    initial: EMPTY,
  });
  const bind = (name: "name" | "company" | "email" | "details") => ({
    name,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(name, e.target.value),
    "aria-invalid": errors[name] ? true : undefined,
  });

  return (
    <section id="contact" className="band overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">
        <p data-reveal className="eyebrow text-smoke">Let’s Talk</p>
        <h2 data-reveal className="display-2 mt-5">READY TO MAKE<br />YOUR NEXT<br /><span className="text-smoke">MOVE?</span></h2>

        <form ref={form} onSubmit={submit} data-reveal className="mt-14 w-full max-w-6xl text-xl leading-relaxed md:text-3xl" noValidate>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-4">
            <span className="text-paper/60">Hello SCAELIFY, I'm</span>
            <input required {...bind("name")} placeholder="your name" aria-label="Your name"
              className="min-w-44 flex-1 border-b border-white/30 bg-transparent pb-1 font-semibold placeholder:text-paper/25" />
            <span className="text-paper/60">from</span>
            <input {...bind("company")} placeholder="company (optional)" aria-label="Company"
              className="min-w-44 flex-1 border-b border-white/30 bg-transparent pb-1 font-semibold placeholder:text-paper/25" />
          </p>
          <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-4">
            <span className="text-paper/60">Reach me at</span>
            <input required type="email" {...bind("email")} placeholder="you@company.com" aria-label="Email"
              className="min-w-56 flex-1 border-b border-white/30 bg-transparent pb-1 font-semibold placeholder:text-paper/25" />
          </p>
          <label className="mt-10 block">
            <span className="text-paper/60">Tell us a little about your project.</span>
            <textarea {...bind("details")} rows={3} placeholder="Your vision, requirements, timeline and budget..." aria-label="Project details"
              className="mt-3 w-full resize-none border-b border-white/30 bg-transparent pb-2 text-lg font-medium placeholder:text-paper/25 md:text-xl" />
          </label>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button type="submit" disabled={status === "sending"}
              className="btn-sweep inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 text-[13px] font-bold uppercase tracking-[0.16em] text-ink btn-sweep-dark disabled:opacity-60">
              {status === "sending" ? "Sending…" : <>Submit <Send size={15} /></>}
            </button>
            {site.contactEmail && <a className="u-link text-base text-paper/75" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
          </div>

          <Honeypot value={values.website} onValue={(value) => set("website", value)} />
          {status === "invalid" && (
            <ul className="mt-7 space-y-1 text-base text-[#FFB4A1]">{Object.entries(errors).map(([field, message]) => <li key={field}>{message}</li>)}</ul>
          )}
          <FormNotice status={status} kind={kind} values={values} retryAfterSeconds={retryAfterSeconds} sentText="We’ve received your request. Expect a reply within one business day." />

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 py-1 text-sm font-semibold uppercase tracking-[0.16em] text-paper/70 hover:text-paper">
                {s.label} <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </form>
      </div>
    </section>
  );
}
