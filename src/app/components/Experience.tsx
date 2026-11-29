import { experience, skills } from "@/data/site";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-5 py-16">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Experience</h2>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {experience.map((e) => (
          <li key={e.role + e.org} className="grid gap-1 py-5 md:grid-cols-[200px_1fr] md:gap-8">
            <p className="text-sm text-muted">{e.dates}</p>
            <div>
              <p className="font-semibold">{e.role} <span className="font-normal text-muted">· {e.org}</span></p>
              <p className="mt-1 text-muted">{e.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="mt-14 text-xl font-semibold">Skills</h3>
      <dl className="mt-5 grid gap-5 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group} className="rounded-xl border border-line bg-surface p-5">
            <dt className="text-sm font-semibold">{s.group}</dt>
            <dd className="mt-2 text-muted">{s.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
