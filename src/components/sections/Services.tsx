import { serviceGroups } from "@/data/content";

export default function Services() {
  return (
    <section id="services" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 data-reveal className="display-2">What<br />We Do</h2>
          <p data-reveal className="max-w-sm text-base leading-relaxed text-ink/60">
            We build standout digital products and experiences that move our clients’ brands forward — across four connected capabilities.
          </p>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {serviceGroups.map((g, gi) => (
            <div key={g.title} data-reveal data-delay={gi * 0.08}>
              <h3 className="flex items-baseline gap-3 border-t-2 border-ink pt-4 text-xl font-bold uppercase tracking-tight">
                <span className="text-xs text-ink/40">0{gi + 1}</span>{g.title}
              </h3>
              <ul className="mt-5 space-y-1">
                {g.items.map((item) => (
                  <li key={item}>
                    <a href="#contact" className="group flex items-center justify-between border-b border-ink/10 py-2.5 text-[15px] font-medium text-ink/75 transition-all hover:pl-2 hover:text-ink">
                      {item}<span className="opacity-0 transition-opacity group-hover:opacity-100">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-10 text-xs uppercase tracking-[0.28em] text-ink/40">Tap a capability to start a conversation ↗</p>
      </div>
    </section>
  );
}
