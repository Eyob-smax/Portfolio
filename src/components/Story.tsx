import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { projects, story, type Chapter } from "@/content";
import { useLit } from "@/lib/useLit";
import Scene from "./Scenes";

function ChapterRow({ chapter, flip }: { chapter: Chapter; flip: boolean }) {
  const [ref, lit] = useLit<HTMLDivElement>();
  const project = projects.find((p) => p.slug === chapter.project);
  return (
    <li className="wrap grid items-center gap-x-24 gap-y-8 py-12 max-lg:pl-14 lg:grid-cols-2 lg:py-20">
      <div className={`rise ${flip ? "lg:order-2" : ""}`}>
        <h2 className="max-w-[20ch] text-[clamp(1.7rem,3.3vw,2.6rem)] font-bold">{chapter.title}</h2>
        <div className="mt-5 max-w-[52ch] space-y-4 text-lg text-muted">
          {chapter.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {project && (
          <Link
            to={`/projects/${project.slug}`}
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-link underline underline-offset-4"
          >
            See {project.title} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div
        ref={ref}
        data-wire
        className={`sheet min-w-0 overflow-hidden transition-[border-color,box-shadow] duration-700 ${
          lit ? "border-teal-soft! shadow-lg shadow-teal/20" : ""
        }`}
      >
        <Scene id={chapter.id} lit={lit} />
      </div>
    </li>
  );
}

export default function Story() {
  return (
    <ol id="story" aria-label="My story" className="pb-8">
      {story.map((chapter, i) => (
        <ChapterRow key={chapter.id} chapter={chapter} flip={i % 2 === 1} />
      ))}
    </ol>
  );
}
