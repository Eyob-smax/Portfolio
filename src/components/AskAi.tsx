import { ArrowUp, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useAssistant } from "@/lib/useAssistant";

const MAX_LENGTH = 200;
const SUGGESTIONS = [
  "What has Eyob built with NestJS?",
  "Which project shows real-time work?",
  "Has Eyob led a team?",
];

export default function AskAi() {
  const [open, setOpen] = useState(false);
  const { messages, busy, ask } = useAssistant();
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, open]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.current?.value.trim();
    if (!question || busy) return;
    ask(question);
    event.currentTarget.reset();
  };

  if (!open) {
    return (
      <button
        ref={opener}
        type="button"
        onClick={() => setOpen(true)}
        className="btn fixed right-4 bottom-4 z-40 border-2 border-white bg-night text-white shadow-lg hover:bg-taxi-deep sm:right-6 sm:bottom-6"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>
          Ask AI<span className="max-sm:sr-only"> about me</span>
        </span>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Ask AI about Eyob"
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="fixed inset-x-3 bottom-3 z-40 flex h-[min(34rem,calc(100dvh-5.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-100"
    >
      <div className="flex items-center justify-between bg-taxi py-2 pr-2 pl-5 text-white">
        <h2 className="text-lg font-bold">Ask AI about me</h2>
        <button type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center">
          <X size={20} />
        </button>
      </div>

      <div ref={log} role="log" aria-live="polite" aria-busy={busy} className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.length === 0 && (
          <>
            <p className="text-muted">
              It answers from my projects and work history, and it can be wrong. For anything important, ask me.
            </p>
            <ul className="grid gap-2">
              {SUGGESTIONS.map((question) => (
                <li key={question}>
                  <button
                    type="button"
                    onClick={() => ask(question)}
                    className="min-h-11 w-full rounded-lg border border-line px-3.5 py-2 text-left font-medium hover:border-link"
                  >
                    {question}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {messages.map(({ id, from, text }) =>
          from === "visitor" ? (
            <p key={id} className="ml-auto w-fit max-w-[85%] rounded-xl bg-taxi px-4 py-2 text-white">
              {text}
            </p>
          ) : (
            <div key={id} className="prose-sm">
              {text ? (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    a: ({ href, children }) => (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {children}
                      </a>
                    ),
                  }}
                >
                  {text}
                </ReactMarkdown>
              ) : (
                <span className="text-muted">Thinking…</span>
              )}
            </div>
          )
        )}
      </div>

      <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
        <input
          ref={input}
          name="question"
          maxLength={MAX_LENGTH}
          autoComplete="off"
          aria-label="Your question"
          placeholder="Type a question"
          className="min-h-11 min-w-0 flex-1 rounded-lg border border-line bg-paper px-3.5 text-base"
        />
        <button
          type="submit"
          disabled={busy}
          aria-label="Send"
          className="grid size-11 place-items-center rounded-lg bg-taxi text-white hover:bg-taxi-deep disabled:opacity-50"
        >
          <ArrowUp size={20} />
        </button>
      </form>
    </div>
  );
}
