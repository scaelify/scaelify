"use client";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { site } from "@/data/content";

type Status = "idle" | "sending" | "ready" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", details: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus("error"); setNote("Please add your name and a valid email so we can reply.");
      return;
    }
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    setStatus("sending");

    if (endpoint) {
      try {
        const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
        if (!res.ok) throw new Error();
        setStatus("ready"); setNote("Great! We’ve received your request — expect a reply within one business day.");
        setForm({ name: "", company: "", email: "", details: "" });
      } catch {
        setStatus("error"); setNote("Something went wrong sending that. Please try again, or reach us via socials below.");
      }
      return;
    }

    // No backend configured: hand the message to the visitor's mail app.
    // Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local to enable. See README.
    const to = site.contactEmail;
    const subject = encodeURIComponent(`New project enquiry — ${form.name}${form.company ? ` (${form.company})` : ""}`);
    const body = encodeURIComponent(`Hi SCAELIFY,\n\nMy name is ${form.name}${form.company ? ` from ${form.company}` : ""}.\n\n${form.details}\n\n— ${form.name} (${form.email})`);
    if (to) window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setStatus("ready");
    setNote(to
      ? "Your email app should open with your message ready to send. We’ll reply within one business day."
      : "Thanks — your enquiry is composed and ready. Connect an inbox (NEXT_PUBLIC_CONTACT_EMAIL in .env.local — see README) to deliver it in one click.");
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">
        <p data-reveal className="eyebrow text-smoke">Let’s Talk</p>
        <h2 data-reveal className="display-2 mt-5">READY TO MAKE<br />YOUR NEXT<br /><span className="text-smoke">MOVE?</span></h2>

        <form onSubmit={submit} data-reveal className="mt-14 w-full max-w-6xl text-xl leading-relaxed md:text-3xl" noValidate>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-4">
            <span className="text-paper/60">Hello SCAELIFY, I'm</span>
            <input required value={form.name} onChange={set("name")} placeholder="your name" aria-label="Your name"
              className="min-w-44 flex-1 border-b border-white/30 bg-transparent pb-1 font-semibold placeholder:text-paper/25" />
            <span className="text-paper/60">from</span>
            <input value={form.company} onChange={set("company")} placeholder="company (optional)" aria-label="Company"
              className="min-w-44 flex-1 border-b border-white/30 bg-transparent pb-1 font-semibold placeholder:text-paper/25" />
          </p>
          <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-4">
            <span className="text-paper/60">Reach me at</span>
            <input required type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" aria-label="Email"
              className="min-w-56 flex-1 border-b border-white/30 bg-transparent pb-1 font-semibold placeholder:text-paper/25" />
          </p>
          <label className="mt-10 block">
            <span className="text-paper/60">Tell us a little about your project.</span>
            <textarea value={form.details} onChange={set("details")} rows={3} placeholder="Your vision, requirements, timeline and budget..." aria-label="Project details"
              className="mt-3 w-full resize-none border-b border-white/30 bg-transparent pb-2 text-lg font-medium placeholder:text-paper/25 md:text-xl" />
          </label>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button type="submit" disabled={status === "sending"}
              className="btn-sweep inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 text-[13px] font-bold uppercase tracking-[0.16em] text-ink btn-sweep-dark disabled:opacity-60">
              {status === "sending" ? "Sending…" : <>Submit <Send size={15} /></>}
            </button>
            {site.contactEmail && <a className="u-link text-base text-paper/75" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
          </div>

          {status === "ready" && (
            <p role="status" className="mt-7 flex max-w-2xl items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 p-5 text-base leading-relaxed text-paper">
              <CheckCircle2 className="mt-0.5 shrink-0 text-accent" size={20} /><span><strong>Great!</strong> {note}</span>
            </p>
          )}
          {status === "error" && <p role="alert" className="mt-7 max-w-2xl rounded-2xl border border-red-300/40 bg-red-400/10 p-5 text-base text-red-100">{note}</p>}

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-[0.16em] text-paper/70 hover:text-paper">
                {s.label} <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </form>
      </div>
    </section>
  );
}
