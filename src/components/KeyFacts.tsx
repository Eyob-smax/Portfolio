/** The facts worth catching when skimming the jobs, exactly as the text has them. */
const FACTS = [
  "Rated 5.0 on Upwork",
  "saves one client about 10 hours a week",
  "DevWithEyob",
  "Google Developer Groups AAU",
  "no slot is ever booked twice",
  "RemConnect",
  "more than 200 API endpoints",
  "Stripe payments",
  "national voice data platform",
  "8+ clients",
  "mentored 5+ junior developers",
  "ByteDance's Seed model",
  "led a team of four",
  "delivered in full",
  "tourist guiding platform",
];

const PATTERN = new RegExp(`(${FACTS.map((fact) => fact.replace(/[.+]/g, "\\$&")).join("|")})`);

/** Text with its key facts in the accent colour. */
export function KeyFacts({ text }: { text: string }) {
  // A captured split puts the matches at the odd positions.
  return text.split(PATTERN).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-teal in-data-[lights=off]:text-link">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}
