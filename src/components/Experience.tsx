import { alongside, education, jobs, skills } from "@/content";
import { KeyFacts } from "@/components/KeyFacts";
import { skillIcons } from "@/lib/skillIcons";

export function Experience() {
  return (
    <section id="experience" className="wrap py-10 sm:py-14">
      <h2 className="section-title rise text-center">Where I have worked</h2>
      <ol className="mt-10 grid gap-5 md:grid-cols-2">
        {jobs.map((job) => (
          <li key={job.org} className="sheet rise p-6">
            <h3 className="text-xl font-bold">{job.org}</h3>
            <p className="mt-1 font-medium text-muted">
              {job.role}, {job.place}
            </p>
            <p className="mt-3">
              <KeyFacts text={job.summary} />
            </p>
            {job.result && (
              <p className="mt-4">
                <strong className="text-2xl font-bold text-link">{job.result.figure}</strong>{" "}
                <span className="text-muted">{job.result.label}</span>
              </p>
            )}
          </li>
        ))}
        {alongside.map(({ title, text }) => (
          <li key={title} className="sheet rise p-6">
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-3">
              <KeyFacts text={text} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="wrap py-10 sm:py-14">
      <h2 className="section-title rise text-center">Tech stack and tools</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ area, items }, i) => (
          <div key={area} className={`sheet rise p-5 sm:p-6 ${i === 0 ? "md:col-span-2" : ""}`}>
            <h3 className="text-xl font-bold">{area}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {items.map((name) => {
                const Icon = skillIcons[name];
                return (
                  <li
                    key={name}
                    className="flex min-h-11 items-center gap-2.5 rounded-lg border border-line bg-mist px-3.5 py-1.5 leading-snug font-semibold transition-[border-color,translate] duration-200 hover:-translate-y-1 hover:border-teal-soft"
                  >
                    {Icon && <Icon size={20} className="shrink-0 text-teal-soft" aria-hidden="true" />}
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div id="education" className="mt-10">
        <h3 className="text-xl font-bold">Education</h3>
        <ul className="mt-4 grid gap-1 text-lg">
          {education.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
