import portrait from "@/assets/profile.webp";
import Contact from "@/components/Contact";
import { Experience, Skills } from "@/components/Experience";
import Journal from "@/components/Journal";
import PullCord from "@/components/PullCord";
import Projects from "@/components/Projects";
import Story from "@/components/Story";
import Wire from "@/components/Wire";
import { profile } from "@/content";

export default function Home() {
  return (
    <>
      <div className="relative isolate">
        <Wire />
        <section
          id="home"
          className="wrap relative grid items-center gap-x-24 gap-y-10 py-12 max-lg:text-center lg:min-h-[calc(100svh-8rem)] lg:grid-cols-2"
        >
          <PullCord />
          <div className="max-lg:order-2">
            <h1 className="text-[clamp(2.1rem,4.4vw,3.6rem)] font-bold leading-[1.15]! uppercase">
              Hi, I’m Eyob, a <span className="inline-block animate-strike text-teal-soft">full-stack</span> engineer
            </h1>
            <p className="mt-5 max-w-[46ch] text-xl text-muted max-lg:mx-auto">
              <strong className="font-bold text-teal-soft">Backend focused.</strong> {profile.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-4 max-lg:justify-center">
              <a
                href="/Resume.pdf"
                download="Eyob_Simachew_CV.pdf"
                className="btn bg-teal text-white shadow-lg shadow-teal/50 hover:bg-press"
              >
                Download resume
              </a>
              <a href="/#contact" className="btn bg-chip hover:bg-line">
                Contact me
              </a>
            </div>
          </div>
          <Portrait />
        </section>
        <Journal />
        <Story />
      </div>
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}

/** A cut-out photo standing in the ring: the head rises above it, the shoulders stay inside. */
function Portrait() {
  const ring = "absolute inset-0 rounded-full border-4 border-teal-soft animate-ring";
  return (
    <div data-wire className="relative mx-auto w-fit">
      <span className={ring} />
      <span className={`${ring} [animation-delay:1.2s]`} />
      <img
        src={portrait}
        alt={profile.name}
        width={640}
        height={640}
        className="relative size-48 rounded-full border-4 border-teal-soft bg-paper object-cover sm:size-64 lg:size-80"
      />
    </div>
  );
}
