import { ArrowDownToLine } from "lucide-react";
import portrait from "@/assets/profile.webp";
import BookingRace from "@/components/BookingRace";
import Contact from "@/components/Contact";
import { Experience, Skills } from "@/components/Experience";
import Journal from "@/components/Journal";
import Work from "@/components/Work";
import { profile } from "@/content";

export default function Home() {
  return (
    <>
      <section className="bg-taxi text-white">
        <div className="wrap grid items-center gap-x-14 gap-y-12 pt-10 pb-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:pt-6">
          <div>
            <img
              src={portrait}
              alt={profile.name}
              width={640}
              height={640}
              className="size-20 rounded-full border-3 border-white object-cover sm:size-24"
            />
            <h1 className="mt-6 text-[clamp(2.3rem,5.2vw,3.9rem)] font-bold">
              I build backends that hold when everyone clicks at once
            </h1>
            <p className="mt-6 max-w-[54ch] text-lg text-white/90">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/#contact" className="btn bg-daisy text-night hover:bg-white">
                Get in touch
              </a>
              <a
                href="/Resume.pdf"
                download="Eyob_Simachew_CV.pdf"
                className="btn border-2 border-white hover:bg-white hover:text-taxi"
              >
                <ArrowDownToLine size={18} aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>
          <BookingRace />
        </div>
      </section>
      <Work />
      <Experience />
      <Skills />
      <Journal />
      <Contact />
    </>
  );
}
