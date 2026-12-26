import { alongside, education, jobs, skills } from "@/content";
import { skillIcons } from "@/lib/skillIcons";

export function Experience() {
  return (
    <section id="experience" className="wrap py-16 sm:py-24">
      <h2 className="section-title rise text-center">Where I have worked</h2>
      <ol className="mt-10 grid gap-5 md:grid-cols-2">
        {jobs.map((job) => (
          <li key={job.org} className="sheet rise p-6">
            <h3 className="text-xl font-bold">{job.org}</h3>
            <p className="mt-1 font-medium text-muted">
              {job.role}, {job.place}
            </p>
            <p className="mt-3">{job.summary}</p>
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
            <p className="mt-3">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="wrap py-16 sm:py-24">
      <h2 className="section-title rise text-center">Tech stack and tools</h2>
      <div className="mt-10 grid gap-10">
        {skills.map(({ level, items }) => (
          <div key={level}>
            <h3 className="text-xl font-bold">{level}</h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {items.map((name) => {
                const Icon = skillIcons[name];
                return (
                  <li key={name} className="sheet rise flex min-h-12 transition-[border-color,translate] duration-200 hover:-translate-y-1 hover:border-teal-soft items-center gap-3 px-4 font-semibold">
                    {Icon && <Icon size={20} className="text-teal" aria-hidden="true" />}
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-xl font-bold">Studied</h3>
          <ul className="mt-4 grid gap-1 text-lg">
            {education.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
