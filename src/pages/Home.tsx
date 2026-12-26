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
  const ring = "absolute inset-x-0 bottom-0 aspect-square rounded-full";
  return (
    <div data-wire className="relative mx-auto w-48 sm:w-68 lg:w-88">
      <span className={`${ring} animate-ring border-4 border-teal-soft`} />
      <span className={`${ring} animate-ring border-4 border-teal-soft [animation-delay:1.2s]`} />
      <span
        className={`${ring} bg-teal bg-[linear-gradient(to_right,#ffffff24_1px,transparent_1px),linear-gradient(to_bottom,#ffffff24_1px,transparent_1px)] bg-size-[24px_24px] bg-center`}
      />
      <span className={`${ring} border-4 border-teal-deep`} />
      <img src={portrait} alt={profile.name} width={720} height={831} className="relative w-full" />
      {/* The lower half of the ring again, in front of the shoulders. */}
      <span className={`${ring} border-4 border-teal-deep [clip-path:inset(50%_0_0)]`} />
    </div>
  );
}
