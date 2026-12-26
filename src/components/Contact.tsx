import { useState, type FormEvent } from "react";
import { profile } from "@/content";
import { BASE_URL } from "@/lib/config";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "failed"; reason: string };

const FIELD =
  "mt-1.5 w-full rounded-lg border border-muted bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink/55";

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ kind: "sending" });
    try {
      const res = await fetch(`${BASE_URL}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          subject: "Portfolio contact message",
        }),
      });
      // A proxy error arrives as HTML, so the body may not be JSON.
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      if (!res.ok) {
        const known = res.status === 400 && body?.message;
        throw new Error(known || "Your message could not be sent.");
      }
      form.reset();
      setStatus({ kind: "sent" });
    } catch (error) {
      const reason =
        error instanceof TypeError ? "Your message could not be sent." : (error as Error).message;
      setStatus({ kind: "failed", reason });
    }
  };

  return (
    <section id="contact">
      <div className="wrap grid gap-12 py-10 sm:py-14 md:grid-cols-2">
        <div>
          <h2 className="section-title">Tell me what you are building</h2>
          <p className="mt-4 max-w-[44ch] text-lg">
            I am in Addis Ababa and work remotely with teams in Europe and the US. This is where the next chapter starts.
          </p>
          <ul className="mt-8 grid gap-1 text-lg font-semibold">
            <li>
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                {profile.phone}
              </a>
            </li>
          </ul>
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {profile.links.map(({ label, href }) => (
              <li key={label}>
                <a
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={send} className="sheet grid content-start gap-5 p-5 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="font-semibold">
              Name
              <input className={FIELD} name="name" autoComplete="name" required />
            </label>
            <label className="font-semibold">
              Email
              <input className={FIELD} name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label className="font-semibold">
            Message
            <textarea className={`${FIELD} min-h-36 resize-y`} name="message" maxLength={5000} required />
          </label>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status.kind === "sending"}
              className="btn bg-teal text-white hover:bg-press disabled:opacity-60"
            >
              {status.kind === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" className="min-w-0 flex-1 basis-48 font-semibold">
              {status.kind === "sent" && "Sent. I will reply by email."}
              {status.kind === "failed" && (
                <>
                  {status.reason} You can also write to {profile.email}.
                </>
              )}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
