import { useState } from "react";
import { Link } from "react-router";
import { projects, type Category, type Project } from "@/content";
import { projectImage } from "@/lib/images";

const FILTERS: [Category | "all", string][] = [
  ["all", "Everything"],
  ["backend", "Backend"],
  ["full-stack", "Full-stack"],
  ["frontend", "Frontend"],
  ["bots", "Bots"],
  ["tools", "Tools"],
];
/** How many projects get a large picture before the compact list begins. */
const LARGE = 4;

function LargeProject({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <div className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-taxi">
        <img
          src={projectImage(project.images[0])}
          alt=""
          loading="lazy"
          className="size-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-4 text-2xl font-bold">
        <Link
          to={`/projects/${project.slug}`}
          className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-prose text-muted">{project.summary}</p>
      <p className="mt-2 text-[0.95rem]">{project.tags.slice(0, 4).join(", ")}</p>
    </article>
  );
}

function CompactProject({ project }: { project: Project }) {
  return (
    <li className="group relative grid grid-cols-[5.5rem_1fr] items-center gap-4 border-t border-line py-4 sm:grid-cols-[8rem_14rem_1fr] sm:gap-6">
      <img
        src={projectImage(project.images[0])}
        alt=""
        loading="lazy"
        className="aspect-[4/3] w-full rounded-lg border border-line object-cover object-left-top"
      />
      <div className="contents max-sm:block">
        <h3 className="text-lg font-bold">
          <Link
            to={`/projects/${project.slug}`}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {project.title}
          </Link>
        </h3>
        <p className="text-muted max-sm:mt-1 max-sm:text-[0.95rem]">{project.summary}</p>
      </div>
    </li>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const shown = projects.filter(
    (p) => filter === "all" || p.categories.includes(filter)
  );

  return (
    <section id="work" className="wrap py-16 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="section-title">Things I have built</h2>
        <div role="group" aria-label="Filter projects" className="-mx-1 flex flex-wrap">
          {FILTERS.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={`min-h-11 rounded-lg px-3 font-semibold transition-colors ${
                filter === value ? "bg-daisy text-night" : "text-muted hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {shown.slice(0, LARGE).map((p) => (
          <LargeProject key={p.slug} project={p} />
        ))}
      </div>
      {shown.length > LARGE && (
        <ul className="mt-14 border-b border-line">
          {shown.slice(LARGE).map((p) => (
            <CompactProject key={p.slug} project={p} />
          ))}
        </ul>
      )}
    </section>
  );
}
