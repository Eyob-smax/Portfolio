import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { projects, type Group, type Project } from "@/content";
import { projectImage } from "@/lib/images";
import Flow from "./Flow";

/** Shown large, in this order. The wide card changes side on every row. */
const LARGE = ["remconnect", "eldcp", "propily-viewing-scheduler", "eskista", "merchos", "gbi-gubae-portal"];
const GROUPS: [Group, string][] = [
  ["teams", "With companies and clients"],
  ["community", "For the community"],
  ["products", "My own products"],
  ["tools", "Bots and tools"],
  ["practice", "Assessments and early work"],
];

const large = LARGE.map((slug) => projects.find((p) => p.slug === slug)).filter((p) => p !== undefined);
const rest = GROUPS.map(([group, title]) => ({
  title,
  items: projects.filter((p) => p.group === group && !LARGE.includes(p.slug)),
})).filter(({ items }) => items.length > 0);

function Picture({ project, className }: { project: Project; className: string }) {
  return (
    <div className={`overflow-hidden border-b border-line bg-mist ${className}`}>
      {project.images[0] ? (
        <img
          src={projectImage(project.images[0])}
          alt=""
          loading="lazy"
          className="size-full object-cover object-left-top transition-[object-position,scale] duration-[1200ms] group-hover:scale-105 group-hover:object-[left_60%]"
        />
      ) : (
        <Flow steps={project.flow ?? []} />
      )}
    </div>
  );
}

function LargeCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <li className={`unfold ${wide ? "lg:col-span-7" : "lg:col-span-5"}`}>
      <article className="sheet group relative flex h-full flex-col overflow-hidden transition-[border-color,box-shadow] duration-500 hover:border-teal-soft hover:shadow-xl hover:shadow-teal/25">
        <Picture project={project} className="h-56 sm:h-80" />
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-2xl font-bold">
            <Link to={`/projects/${project.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-[56ch] text-lg text-muted">{project.summary}</p>
          <p className="mt-auto pt-4 font-medium text-link">{project.tags.slice(0, 4).join(", ")}</p>
        </div>
      </article>
    </li>
  );
}

function Screen({ project }: { project: Project }) {
  return (
    <article className="sheet group overflow-hidden">
      <Picture project={project} className="aspect-[16/10]" />
      <div className="p-6">
        <h4 className="text-2xl font-bold">{project.title}</h4>
        <p className="mt-2 text-lg text-muted">{project.summary}</p>
        <p className="mt-3 font-medium text-link">{project.tags.slice(0, 5).join(", ")}</p>
        <Link to={`/projects/${project.slug}`} className="btn mt-5 bg-teal text-white hover:bg-press">
          Read more <span className="sr-only">about {project.title}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

/** A fuse panel: one switch per project, and a screen that shows the one switched on. */
function Panel() {
  const [on, setOn] = useState(rest[0].items[0]);
  return (
    <div className="mt-20 grid items-start gap-x-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="sheet rise p-5 sm:p-7">
        <h3 className="text-2xl font-bold">Flip a switch to see the rest</h3>
        {rest.map(({ title, items }) => (
          <div key={title} className="mt-6">
            <h4 className="font-semibold text-muted">{title}</h4>
            <ul className="mt-2">
              {items.map((project) => {
                const active = project === on;
                return (
                  <li key={project.slug} className="border-t border-line">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOn(project)}
                      className="flex min-h-13 w-full items-center gap-4 text-left text-lg font-semibold hover:text-link"
                    >
                      <span className={`flex h-7 w-12 shrink-0 rounded-md border-2 p-0.5 transition-colors ${active ? "border-teal-deep bg-lamp" : "border-line bg-mist"}`}>
                        <span className={`h-full w-4 rounded-sm bg-teal transition-transform duration-300 ${active ? "translate-x-6" : ""}`} />
                      </span>
                      {project.title}
                    </button>
                    {active && (
                      <div className="pt-2 pb-5 lg:hidden">
                        <Screen project={project} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="sticky top-24 max-lg:hidden" aria-live="polite">
        <div key={on.slug} className="animate-strike [animation-duration:700ms]">
          <Screen project={on} />
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap py-16 sm:py-24">
      <h2 className="section-title rise text-center">My projects</h2>
      <ul className="mt-12 grid gap-6 lg:grid-cols-12">
        {large.map((project, i) => (
          <LargeCard key={project.slug} project={project} wide={i % 4 === 0 || i % 4 === 3} />
        ))}
      </ul>
      <Panel />
    </section>
  );
}
