import { culture } from "@/data/careers";

const tilt = ["lg:-rotate-2", "lg:rotate-1 lg:mt-14", "lg:-rotate-1 lg:mt-4", "lg:rotate-2", "lg:-rotate-1 lg:mt-10"];

/** Notes pinned up at slightly different angles; each one straightens when you point at it. */
export default function CultureNotes() {
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-6 lg:gap-6">
      {culture.map((note, i) => (
        <li key={note.title} data-reveal data-delay={(i % 3) * 0.08} className={`${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2" : ""}`}>
          <div data-swirl className={`flex h-full min-h-[13rem] flex-col justify-between gap-8 rounded-2xl bg-paper p-6 text-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:rotate-0 md:min-h-[17rem] md:p-8 ${tilt[i % tilt.length]}`}>
            <h3 className="max-w-xs text-2xl font-bold leading-[1.05] tracking-tight md:text-3xl">{note.title}</h3>
            <p className="max-w-md text-base leading-relaxed text-ink/80">{note.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
