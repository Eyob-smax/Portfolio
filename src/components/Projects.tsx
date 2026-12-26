import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { profile, projects, type Group, type Project } from "@/content";
import { projectImage } from "@/lib/images";
import { useLit } from "@/lib/useLit";
import Flow from "./Flow";
import Loop from "./Loop";

const GROUPS: Record<Group, string> = {
  teams: "Companies and clients",
  products: "My own products",
  community: "For the community",
  tools: "Bots and tools",
  practice: "Assessments and early work",
};
const groups = Object.keys(GROUPS) as Group[];
const inGroup = (group: Group) => projects.filter((p) => p.group === group);

/** These open the first row, in this order. */
const FIRST = ["remconnect", "eldcp", "propily-viewing-scheduler", "eskista", "rem-assist"];
const place = ({ slug }: Project) => (FIRST.includes(slug) ? FIRST.indexOf(slug) : FIRST.length);
const teams = inGroup("teams").sort((a, b) => place(a) - place(b));
const others = groups.filter((group) => group !== "teams").flatMap(inGroup);

/** One bulb per live application, lit one after another. */
function LiveApps() {
  const [ref, lit] = useLit<HTMLDivElement>();
  const { count, text } = profile.liveApps;
  return (
    <div ref={ref} className="mt-8 text-center">
      <div aria-hidden="true" className="mx-auto flex max-w-2xl justify-between border-t-3 border-teal-soft px-2">
        {Array.from({ length: Number.parseInt(count) }, (_, i) => (
          <span key={i} className="flex flex-col items-center">
            <span className="h-3 w-0.5 bg-teal-soft" />
            <span
              style={{ transitionDelay: `${i * 110}ms` }}
              className={`size-3.5 rounded-full border-2 border-teal-deep transition-[background-color,box-shadow] duration-300 sm:size-5 ${
                lit ? "bg-lamp shadow-[0_0_14px_4px] shadow-lamp/60" : "bg-mist"
              }`}
            />
          </span>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-[26ch] text-2xl font-bold text-balance sm:text-3xl">
        <span className="block font-display text-[clamp(4rem,9vw,6.5rem)] leading-none text-teal-soft">{count}</span>{" "}
        {text}
      </p>
      <p className="mt-3 text-lg text-muted">Here are some of them, with my own projects below.</p>
    </div>
  );
}

/** A project hanging from the power line. */
function Card({ project, copy }: { project: Project; copy: boolean }) {
  return (
    <li className="group relative w-[min(26rem,82vw)] shrink-0 px-3 pt-9 before:absolute before:inset-x-0 before:top-2 before:h-0.75 before:bg-teal-soft">
      <span aria-hidden="true" className="absolute top-2 left-1/2 h-7 w-0.5 bg-teal-soft" />
      <span
        aria-hidden="true"
        className="absolute top-0.5 left-1/2 size-4 -translate-x-[7px] rounded-full border-2 border-teal-deep bg-mist transition duration-300 group-focus-within:bg-lamp group-hover:bg-lamp group-hover:shadow-[0_0_16px_6px] group-hover:shadow-lamp/60"
      />
      <article className="sheet relative flex h-full origin-top flex-col overflow-hidden transition-[border-color,rotate] duration-500 group-hover:rotate-[0.6deg] group-hover:border-teal-soft">
        <div className="h-60 overflow-hidden border-b border-line bg-mist">
          {project.images[0] ? (
            <img
              src={projectImage(project.images[0])}
              alt=""
              loading="lazy"
              className="size-full object-cover object-left-top transition-[scale] duration-[1200ms] group-hover:scale-105"
            />
          ) : (
            <Flow steps={project.flow ?? []} compact />
          )}
        </div>
        <div className="flex flex-1 flex-col p-5">
          {project.group !== "teams" && <p className="text-[0.95rem] text-muted">{GROUPS[project.group]}</p>}
          <h4 className="text-xl font-bold">
            <Link
              to={`/projects/${project.slug}`}
              tabIndex={copy ? -1 : undefined}
              className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
            >
              {project.title}
            </Link>
          </h4>
          <p className="mt-2 text-muted">{project.summary}</p>
          <p className="mt-auto pt-3 text-[0.95rem] font-medium text-link">{project.tags.slice(0, 4).join(", ")}</p>
        </div>
      </article>
    </li>
  );
}

export default function Projects() {
  const [paused, setPaused] = useState(false);
  const row = (items: Project[]) => (copy: boolean) =>
    items.map((project) => <Card key={project.slug} project={project} copy={copy} />);
  const Icon = paused ? Play : Pause;

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="wrap">
        <h2 className="section-title rise text-center">My projects</h2>
        <LiveApps />
        <div className="mt-14 mb-5 flex items-center justify-between gap-4">
          <h3 className="text-2xl font-bold">For companies and clients</h3>
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="btn shrink-0 bg-chip hover:bg-line motion-reduce:hidden"
          >
            <Icon size={18} aria-hidden="true" /> {paused ? "Play" : "Pause"}
            <span className="sr-only"> the moving projects</span>
          </button>
        </div>
      </div>
      <Loop label="Projects for companies and clients" paused={paused}>
        {row(teams)}
      </Loop>
      <h3 className="wrap mt-8 mb-5 text-2xl font-bold">My own work</h3>
      <Loop label="My own projects" paused={paused} backwards>
        {row(others)}
      </Loop>

      <div className="wrap mt-6">
        <details className="sheet group/all">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between px-5 text-lg font-semibold hover:text-link sm:px-7">
            See all {projects.length} projects as a list
            <span aria-hidden="true" className="text-2xl transition-transform group-open/all:rotate-45">+</span>
          </summary>
          <div className="gap-x-10 border-t border-line p-5 sm:columns-2 sm:p-7 lg:columns-3">
            {groups.map((group) => (
              <div key={group} className="mb-6 break-inside-avoid">
                <h4 className="font-semibold text-muted">{GROUPS[group]}</h4>
                <ul className="mt-1">
                  {inGroup(group).map(({ slug, title }) => (
                    <li key={slug} className="border-t border-line">
                      <Link to={`/projects/${slug}`} className="flex min-h-11 items-center font-medium underline-offset-4 hover:underline">
                        {title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
