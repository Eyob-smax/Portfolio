/** The path a request takes, for work that has no screen to show. */
export default function Flow({ steps, compact = false }: { steps: string[]; compact?: boolean }) {
  return (
    <ol className={`grid h-full content-center bg-mist ${compact ? "gap-1.5 p-4 text-[0.95rem]" : "gap-2 p-6"}`}>
      {steps.map((step, i) => (
        <li key={step} className="grid grid-cols-[1.25rem_1fr] items-center gap-4 font-semibold">
          <span className="relative grid h-full place-items-center">
            {i < steps.length - 1 && <span className="absolute top-1/2 h-[calc(100%+0.5rem)] w-0.5 bg-teal-soft" />}
            <span
              className="relative size-4 animate-pulse rounded-full border-2 border-teal-deep bg-lamp"
              style={{ animationDelay: `${i * 300}ms` }}
            />
          </span>
          <span className={`rounded-lg border border-line bg-paper px-4 ${compact ? "py-1" : "py-2"}`}>{step}</span>
        </li>
      ))}
    </ol>
  );
}
