import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router";
import Flow from "@/components/Flow";
import { projects } from "@/content";
import { projectImage } from "@/lib/images";

/** First word of titles that have since changed; old links used the title. */
const RENAMED: Record<string, string> = {
  hasabclient: "hasab-sdk",
  podcast: "spacecast",
  youtube: "media-downloader-bot",
};

function findProject(id = "") {
  const key = id.toLowerCase();
  const word = key.split(" ")[0];
  return (
    projects.find((p) => p.slug === key || p.slug === RENAMED[word]) ??
    projects.find((p) => word && p.title.toLowerCase().split(/[ ,]/)[0] === word)
  );
}

export default function ProjectPage() {
  const { id } = useParams();
  const project = findProject(id);

  if (!project) {
    return (
      <section className="wrap min-h-[60vh] py-20">
        <title>Project not found | Eyob Simachew</title>
        <h1 className="section-title">There is no project here</h1>
        <p className="mt-4 text-muted">The link may be old.</p>
        <Link to="/#projects" className="btn mt-8 bg-teal text-white hover:bg-press">
          See all projects
        </Link>
      </section>
    );
  }

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <title>{`${project.title} | Eyob Simachew`}</title>
      <header className="border-b border-line bg-mist">
        <div className="wrap pt-6 pb-14">
          <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
            <ArrowLeft size={18} aria-hidden="true" /> All projects
          </Link>
          <h1 className="mt-6 max-w-[18ch] text-[clamp(2.2rem,5.5vw,4rem)] font-bold">{project.title}</h1>
          <p className="mt-5 max-w-[56ch] text-xl text-muted">{project.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.visit && (
              <a href={project.visit} target="_blank" rel="noopener noreferrer" className="btn bg-teal text-white hover:bg-press">
                {project.visitLabel ?? "Open the live site"}
              </a>
            )}
            {project.source && (
              <a href={project.source} target="_blank" rel="noopener noreferrer" className="btn border border-teal bg-paper hover:bg-mist">
                Read the code
              </a>
            )}
            {project.privateNote && <p className="font-medium">{project.privateNote}</p>}
          </div>
        </div>
      </header>

      <div className="wrap grid gap-x-14 gap-y-10 py-14 md:grid-cols-[1fr_16rem]">
        <div className="sheet max-w-[68ch] space-y-5 p-6 text-lg sm:p-8">
          {project.details.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div>
          <h2 className="text-lg font-bold">Built with</h2>
          <ul className="mt-3 text-muted">
            {project.tags.map((tag) => (
              <li key={tag} className="border-t border-line py-2">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-start gap-6 pb-16">
        {project.flow && (
          <div className="sheet w-full max-w-xl overflow-hidden">
            <Flow steps={project.flow} />
          </div>
        )}
        {project.images.map((image, i) => (
          <img
            key={image}
            src={projectImage(image)}
            alt={`${project.title}, screenshot ${i + 1}`}
            loading={i === 0 ? "eager" : "lazy"}
            className="max-h-[36rem] w-auto max-w-full rounded-xl border border-line"
          />
        ))}
      </div>

      <Link to={`/projects/${next.slug}`} className="group block border-t border-line bg-mist">
        <span className="wrap flex items-center justify-between gap-6 py-10">
          <span>
            <span className="text-muted">Next project</span>
            <span className="mt-1 block font-display text-2xl font-bold underline-offset-4 group-hover:underline">
              {next.title}
            </span>
          </span>
          <ArrowRight aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
