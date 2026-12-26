import { alongside, education, jobs, skills } from "@/content";

export function Experience() {
  return (
    <section id="experience" className="wrap pb-16 sm:pb-24">
      <h2 className="section-title">Where I have worked</h2>
      <ol className="mt-8 border-b border-line">
        {jobs.map((job) => (
          <li
            key={job.org}
            className="grid gap-x-10 gap-y-4 border-t border-line py-7 md:grid-cols-[1fr_17rem]"
          >
            <div>
              <h3 className="text-xl font-bold">{job.org}</h3>
              <p className="mt-1 font-medium">
                {job.role}
                <span className="text-muted">
                  , {job.period}, {job.place}
                </span>
              </p>
              <p className="mt-3 max-w-[62ch] text-muted">{job.summary}</p>
            </div>
            {job.result && (
              <p>
                <strong className="block font-display text-3xl font-bold tracking-tight text-link">
                  {job.result.figure}
                </strong>
                <span className="text-muted">{job.result.label}</span>
              </p>
            )}
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {alongside.map(({ title, text }) => (
          <div key={title}>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const SIZES = [
  "text-[clamp(1.5rem,3.4vw,2.5rem)] font-bold leading-tight",
  "text-[clamp(1.1rem,1.8vw,1.35rem)] font-medium leading-relaxed",
  "text-base leading-relaxed",
];

export function Skills() {
  return (
    <section id="skills" className="bg-taxi text-white">
      <div className="wrap py-16 sm:py-24">
        <h2 className="section-title">What I work with</h2>
        <dl className="mt-10 grid gap-10">
          {skills.map(({ level, items }, i) => (
            <div key={level} className="grid gap-3 md:grid-cols-[15rem_1fr] md:gap-10">
              <dt className="pt-1 font-semibold text-daisy">{level}</dt>
              <dd className={`font-display ${SIZES[i]}`}>{items.join(", ")}</dd>
            </div>
          ))}
          <div className="grid gap-3 md:grid-cols-[15rem_1fr] md:gap-10">
            <dt className="font-semibold text-daisy">Studied</dt>
            <dd>
              <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
                {education.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
