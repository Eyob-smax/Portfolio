import { Hospital, User } from "lucide-react";
import { useState } from "react";
import type { Chapter } from "@/content";
import { useTurn } from "@/lib/useTurn";
import BookingRace from "./BookingRace";
import { VoiceNote, Wave } from "./Wave";

interface SceneProps {
  lit: boolean;
}

const FADE = "transition-all duration-700";

/** A house whose lights come on, with a switch the reader can use. */
function House({ lit }: SceneProps) {
  const [off, setOff] = useState(false);
  const on = lit && !off;
  const glow = `${FADE} ${on ? "fill-lamp" : "fill-mist"}`;
  return (
    <div className="p-5 sm:p-7">
      <svg viewBox="0 0 480 290" className="w-full stroke-teal-deep" fill="none" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" role="img" aria-label="A house with a satellite dish on its roof">
        <path d="M20 270H460" />
        <path className="fill-paper" d="M96 270V130H384V270Z" />
        <path className="fill-teal-soft" d="M70 134 128 62H352L410 134Z" />
        <rect className={glow} x="126" y="164" width="72" height="56" />
        <path d="M162 164V220M126 192H198" />
        <rect className={glow} x="284" y="164" width="72" height="56" />
        <path d="M320 164V220M284 192H356" />
        <rect className="fill-mist" x="218" y="182" width="46" height="88" />
        <circle cx="254" cy="228" r="2" />
        <path d="M241 130V146" />
        <circle className={glow} cx="241" cy="156" r="10" />
        <path d="M306 62V40" />
        <path className="fill-paper" d="M280 14A34 34 0 0 0 330 50Z" />
        <path d="M305 32 324 14" />
        {[14, 26].map((r, i) => (
          <path
            key={r}
            className={FADE}
            style={{ opacity: on ? 1 : 0, transitionDelay: `${300 + i * 200}ms` }}
            d={`M${326 + r * 0.2} ${12 - r * 0.62 + 6}A${r} ${r} 0 0 1 ${332 + r * 0.6} ${18 - r * 0.1}`}
          />
        ))}
      </svg>
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
        <p className="font-semibold">Maya Electronics</p>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          onClick={() => setOff(on)}
          className="inline-flex min-h-11 items-center gap-3 font-semibold"
        >
          Lights
          <span className={`flex h-7 w-12 rounded-full p-1 ${FADE} ${on ? "bg-teal" : "bg-muted"}`}>
            <span className={`size-5 rounded-full bg-white transition-transform ${on ? "translate-x-5" : ""}`} />
          </span>
        </button>
      </div>
    </div>
  );
}

/** One lamp lighting the next ones. */
function Lamps({ lit, labels }: SceneProps & { labels?: string[] }) {
  const count = labels?.length ?? 6;
  const at = (i: number) => (480 / count) * (i + 0.5);
  const lamp = (x: number, y: number, r: number, delay: number) => (
    <g key={x}>
      <circle
        cx={x}
        cy={y}
        r={r * 1.5}
        style={{ transitionDelay: `${delay}ms` }}
        className={`fill-lamp ${FADE} ${lit ? "opacity-25" : "opacity-0"}`}
      />
      <circle
        cx={x}
        cy={y}
        r={r}
        style={{ transitionDelay: `${delay}ms` }}
        className={`stroke-teal-deep ${FADE} ${lit ? "fill-lamp" : "fill-mist"}`}
      />
      <path className="stroke-teal-deep" d={`M${x - r * 0.4} ${y + r + 7}H${x + r * 0.4}`} />
    </g>
  );
  return (
    <div className="p-5 sm:p-7">
      <svg viewBox="0 0 480 230" className="w-full" fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <path
            key={i}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={lit ? 0 : 1}
            style={{ transitionDelay: "300ms" }}
            className={`stroke-teal-soft ${FADE}`}
            d={`M240 86V122H${at(i)}V152`}
          />
        ))}
        {lamp(240, 48, 30, 0)}
        {Array.from({ length: count }, (_, i) => lamp(at(i), 176, 20, 800 + i * 160))}
      </svg>
      {labels && (
        <ul className="grid grid-cols-3 gap-2 text-center text-[0.95rem] font-semibold">
          {labels.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const CODE = [
  'import { Telegraf } from "telegraf";',
  "",
  "const bot = new Telegraf(token);",
  "",
  "bot.start((ctx) =>",
  '  ctx.reply("Hello, student!")',
  ");",
  "bot.launch();",
];

function FirstBot({ lit }: SceneProps) {
  return (
    <div>
      <pre className="overflow-x-auto bg-[#14211f] p-5 font-mono text-[0.82rem] leading-7 text-white sm:p-7 sm:text-base sm:leading-8">
        {CODE.map((line, i) => (
          <code
            key={i}
            style={{ transitionDelay: `${i * 130}ms` }}
            className={`block min-h-7 ${FADE} ${lit ? "" : "opacity-25"}`}
          >
            {line}
          </code>
        ))}
      </pre>
      <div className="grid gap-3 p-5 sm:p-7">
        <Bubble mine>/start</Bubble>
        <Bubble shown={lit} delay={1200}>Hello, student!</Bubble>
      </div>
    </div>
  );
}

function Bubble({
  children,
  mine = false,
  shown = true,
  delay = 0,
}: {
  children: React.ReactNode;
  mine?: boolean;
  shown?: boolean;
  delay?: number;
}) {
  return (
    <div
      style={{ transitionDelay: `${delay}ms` }}
      className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 ${FADE} ${
        mine ? "ml-auto rounded-br-sm bg-teal text-white" : "rounded-bl-sm bg-mist"
      } ${shown ? "" : "translate-y-2 opacity-25"}`}
    >
      {children}
    </div>
  );
}

function VoiceChat({ lit }: SceneProps) {
  return (
    <div className="grid gap-3 p-5 sm:p-7">
      <Bubble>
        <VoiceNote label="voice message" />
      </Bubble>
      <Bubble mine shown={lit} delay={300}>I’m in class, I can’t listen to this right now</Bubble>
      <Bubble shown={lit} delay={1000}>
        Why don’t you just build a bot that converts voice messages into text?
      </Bubble>
      <Bubble mine shown={lit} delay={1900}>
        <a className="-my-2.5 inline-flex min-h-11 items-center underline underline-offset-4" href="https://t.me/voice_T_text_bot" target="_blank" rel="noopener noreferrer">
          @voice_T_text_bot
        </a>
      </Bubble>
    </div>
  );
}

const GREETINGS = [
  ["Amharic", "ሰላም", "am"],
  ["Afaan Oromo", "Akkam", "om"],
  ["Somali", "Iska warran", "so"],
] as const;
const STEPS = ["Record", "Check", "Review", "Dataset"];

/** Three languages, one at a time, on their way to a dataset. */
function Voices({ lit }: SceneProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  const turn = useTurn(GREETINGS.length, lit && chosen === null, 2600);
  const speaking = chosen ?? turn;
  return (
    <div className="p-5 sm:p-7">
      <ul className="grid gap-3">
        {GREETINGS.map(([language, word, code], i) => (
          <li key={code}>
            <button
              type="button"
              aria-pressed={speaking === i}
              onClick={() => setChosen(i)}
              className={`grid w-full grid-cols-[1fr_auto] items-center gap-4 rounded-xl border px-4 py-3 text-left ${FADE} ${
                speaking === i ? "border-teal-soft bg-mist" : "border-line"
              }`}
            >
              <span>
                <span lang={code} className="block text-2xl font-bold">{word}</span>
                <span className="text-muted">{language}</span>
              </span>
              <Wave playing={lit && speaking === i} bars={14} seed={i + 2} />
            </button>
          </li>
        ))}
      </ul>
      <ol className="mt-6 grid grid-cols-4 border-t border-line pt-5 text-center text-[0.95rem] font-semibold">
        {STEPS.map((step, i) => (
          <li key={step} className="relative">
            {i > 0 && <span className="absolute top-[0.4rem] right-1/2 h-0.5 w-full bg-line" />}
            <span
              style={{ transitionDelay: `${600 + i * 400}ms` }}
              className={`relative mx-auto mb-2 block size-3.5 rounded-full ${FADE} ${lit ? "bg-lamp" : "bg-line"}`}
            />
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

const CAREER = [
  ["Apply", "Confirm an email, then a seven-step form with a photo and an introduction video."],
  ["Train", "Courses and lessons, inside the candidate's own portal."],
  ["Certify", "Assessments, then a certificate anyone can check online."],
  ["Work", "A company picks its people from a private shortlist. Shifts, uptime and connection are followed live."],
] as const;

/** Someone travelling from applicant to employee. */
function Career({ lit }: SceneProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  const turn = useTurn(CAREER.length, lit && chosen === null, 2400);
  const at = chosen ?? turn;
  return (
    <div className="p-5 sm:p-7">
      <div className="relative">
        <div className="absolute inset-x-[12.5%] top-[1.3rem] h-1 rounded-full bg-line">
          <div
            className="h-full rounded-full bg-teal-soft transition-[width] duration-700"
            style={{ width: `${(at / (CAREER.length - 1)) * 100}%` }}
          />
          <span
            className="absolute top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-lamp text-socket transition-[left] duration-700"
            style={{ left: `${(at / (CAREER.length - 1)) * 100}%` }}
          >
            <User size={22} aria-hidden="true" />
          </span>
        </div>
        <div role="group" aria-label="Steps" className="grid grid-cols-4">
          {CAREER.map(([name], i) => (
            <button
              key={name}
              type="button"
              aria-pressed={at === i}
              onClick={() => setChosen(i)}
              className={`pt-13 pb-2 font-semibold ${at === i ? "" : "text-muted"}`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 min-h-[6.5rem] rounded-xl bg-mist p-5 text-lg sm:min-h-24">{CAREER[at][1]}</p>
    </div>
  );
}

const CV_LINES = [["Education", 88, 64], ["Skills", 74, 92], ["Experience", 82, 48]] as const;

function CvBuilder({ lit }: SceneProps) {
  return (
    <div className="bg-mist px-5 pt-7 sm:px-10">
      <div className="mx-auto max-w-sm rounded-t-lg border border-b-0 border-line bg-paper p-6">
        <div className="flex items-center gap-4">
          <span className={`size-14 rounded-full ${FADE} ${lit ? "bg-teal-soft" : "bg-mist"}`} />
          <span className="grid flex-1 gap-2">
            <Line width={70} lit={lit} delay={200} strong />
            <Line width={45} lit={lit} delay={350} />
          </span>
        </div>
        {CV_LINES.map(([label, a, b], i) => (
          <div key={label} className="mt-5">
            <p className="font-semibold">{label}</p>
            <div className="mt-2 grid gap-2">
              <Line width={a} lit={lit} delay={600 + i * 350} />
              <Line width={b} lit={lit} delay={750 + i * 350} />
            </div>
          </div>
        ))}
        <p
          style={{ transitionDelay: "1800ms" }}
          className={`mt-6 rounded-lg py-3 text-center font-semibold ${FADE} ${lit ? "bg-teal text-white" : "bg-mist text-muted"}`}
        >
          Ready to apply
        </p>
      </div>
    </div>
  );
}

function Line({ width, lit, delay, strong }: { width: number; lit: boolean; delay: number; strong?: boolean }) {
  return (
    <span className="block h-2.5 rounded-full bg-mist">
      <span
        style={{ width: lit ? `${width}%` : 0, transitionDelay: `${delay}ms` }}
        className={`block h-full rounded-full ${FADE} ${strong ? "bg-ink" : "bg-line"}`}
      />
    </span>
  );
}

/** Each letter of the sign, with its place in the planned name and in the mistyped one. */
const SIGN = [
  ["A", 0, 0], ["f", 1, 3], ["r", 2, 1], ["i", 3, 2], ["Q", 4, 4], ["u", 5, 5], ["e", 6, 6], ["u", 7, 7], ["e", 8, 8],
] as const;
const AHEAD = 5;

/** The mistyped name, and a clinic queue that moves while you stay at home. */
function Queue({ lit }: SceneProps) {
  const [corrected, setCorrected] = useState(false);
  const typo = lit && !corrected;
  // One extra step, so "your turn" stays on screen a little longer.
  const served = Math.min(useTurn(AHEAD + 2, lit, 1500), AHEAD);
  const ahead = AHEAD - served;
  return (
    <div className="p-5 sm:p-7">
      <div role="img" aria-label={typo ? "ArifQueue" : "AfriQueue"} className="relative mx-auto h-12 max-w-md sm:h-16">
        {SIGN.map(([letter, planned, typed], i) => (
          <span
            key={i}
            style={{ translate: `${(typo ? typed : planned) * 100}%`, transitionDelay: lit ? `${i * 90}ms` : undefined }}
            className="absolute inset-y-0 left-0 w-1/9 p-0.5 transition-[translate] duration-700"
          >
            <span
              className={`grid h-full place-items-center rounded-md border-2 border-teal-deep font-display text-xl font-bold transition-colors duration-700 sm:text-3xl ${
                typo && planned !== typed ? "bg-lamp text-socket" : "bg-paper"
              }`}
            >
              {letter}
            </span>
          </span>
        ))}
      </div>
      <div className="mt-3 text-center">
        <button
          type="button"
          onClick={() => setCorrected(!corrected)}
          className="min-h-11 px-3 font-semibold text-link underline underline-offset-4"
        >
          {corrected ? "Put the typo back" : "Correct the typo"}
        </button>
      </div>

      <div className="mt-4 rounded-xl bg-mist p-5">
        <div className="flex items-end gap-3 border-b-2 border-teal-deep pb-1" aria-hidden="true">
          <Hospital size={44} strokeWidth={1.5} className="shrink-0 text-teal-soft" />
          <div className="relative h-10 flex-1 overflow-hidden">
            {Array.from({ length: AHEAD + 1 }, (_, i) => {
              const you = i === AHEAD;
              return (
                <span
                  key={i}
                  style={{ translate: `${(i - served) * 100}%` }}
                  className={`absolute bottom-0 left-0 grid w-1/6 place-items-center px-0.5 ${FADE} ${i < served ? "opacity-0" : ""}`}
                >
                  <span
                    className={`grid aspect-square w-full max-w-9 place-items-center rounded-full border-2 border-teal-deep ${
                      you ? "bg-lamp text-socket" : "bg-paper text-teal-soft"
                    }`}
                  >
                    <User className="size-1/2" />
                  </span>
                </span>
              );
            })}
          </div>
        </div>
        <p className="mt-4 text-lg font-semibold">
          {ahead > 0 ? `${ahead} ${ahead === 1 ? "person" : "people"} ahead of you` : "It is your turn"}
        </p>
        <p className="text-muted">
          {ahead > 2 ? "Stay at home for now." : ahead > 0 ? "Time to leave." : "The clinic is ready for you."}
        </p>
      </div>
    </div>
  );
}

const TRACE = {
  before: { steps: ["Search engine asks for /robots.txt", "Login guard steps in", "Gets the sign-in page"], seo: 83, speed: 61 },
  after: { steps: ["Search engine asks for /robots.txt", "The file is public", "Gets the rules it asked for"], seo: 100, speed: 96 },
};

function Crawler({ lit }: SceneProps) {
  const [chosen, setChosen] = useState<"before" | "after" | null>(null);
  const view = chosen ?? (lit ? "after" : "before");
  const { steps, seo, speed } = TRACE[view];
  return (
    <div className="p-5 sm:p-7">
      <div role="group" aria-label="Show" className="grid grid-cols-2 rounded-xl border border-line p-1">
        {(["before", "after"] as const).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={view === name}
            onClick={() => setChosen(name)}
            className={`min-h-11 rounded-lg font-semibold transition-colors ${
              view === name ? "bg-teal text-white" : "text-muted hover:text-ink"
            }`}
          >
            {name === "before" ? "Before" : "After"}
          </button>
        ))}
      </div>
      <ol className="mt-5 grid">
        {steps.map((step, i) => (
          <li key={i} className="grid grid-cols-[1.25rem_1fr] gap-x-4">
            <span className="flex flex-col items-center">
              <span className={`mt-1.5 size-3 shrink-0 rounded-full ${FADE} ${view === "after" ? "bg-teal" : i ? "bg-lamp" : "bg-muted"}`} />
              {i < steps.length - 1 && <span className="-mb-1 mt-1.5 w-0.5 flex-1 bg-line" />}
            </span>
            <span className="pb-5 font-medium">{step}</span>
          </li>
        ))}
      </ol>
      <div className="grid grid-cols-2 gap-4 border-t border-line pt-5">
        <Dial value={seo} label="SEO" />
        <Dial value={speed} label="Mobile speed" />
      </div>
    </div>
  );
}

function Dial({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center gap-x-4 max-sm:flex-col max-sm:gap-y-2">
      <svg viewBox="0 0 80 80" className="size-20" role="img" aria-label={`${label} score: ${value} out of 100`}>
        <circle cx="40" cy="40" r="34" fill="none" strokeWidth="8" className="stroke-mist" />
        <circle
          cx="40"
          cy="40"
          r="34"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - value}
          transform="rotate(-90 40 40)"
          className={`${FADE} ${value >= 90 ? "stroke-teal" : "stroke-lamp"}`}
        />
        <text x="40" y="47" textAnchor="middle" className="fill-ink text-[20px] font-bold">
          {value}
        </text>
      </svg>
      <span className="font-semibold">{label}</span>
    </div>
  );
}

export default function Scene({ id, lit }: SceneProps & { id: Chapter["id"] }) {
  switch (id) {
    case "maya":
      return <House lit={lit} />;
    case "trade":
      return <Lamps lit={lit} />;
    case "bot":
      return <FirstBot lit={lit} />;
    case "voice":
      return <VoiceChat lit={lit} />;
    case "graduates":
      return <CvBuilder lit={lit} />;
    case "voices":
      return <Voices lit={lit} />;
    case "career":
      return <Career lit={lit} />;
    case "queue":
      return <Queue lit={lit} />;
    case "crawler":
      return <Crawler lit={lit} />;
    case "viewing":
      return <BookingRace />;
    case "passing-on":
      return <Lamps lit={lit} labels={["DevWithEyob", "GDG AAU", "Gibi Gubae"]} />;
  }
}
