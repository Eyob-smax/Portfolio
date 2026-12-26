import { useCallback, useEffect, useRef, useState } from "react";
import { STREAM_ENDPOINT } from "./config";

/** Reset by every chunk: only a stream that has gone quiet is given up on. */
const IDLE_TIMEOUT = 30_000;

export interface ChatMessage {
  id: string;
  from: "visitor" | "assistant";
  text: string;
}

/** Asks the backend about Eyob and streams the answer into a message list. */
export function useAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const stop = useRef<() => void>(() => {});

  useEffect(() => () => stop.current(), []);

  const ask = useCallback((question: string) => {
    const id = crypto.randomUUID();
    setMessages((all) => [
      ...all,
      { id: crypto.randomUUID(), from: "visitor", text: question },
      { id, from: "assistant", text: "" },
    ]);
    setBusy(true);

    const append = (text: string) =>
      setMessages((all) =>
        all.map((m) => (m.id === id ? { ...m, text: m.text + text } : m))
      );

    const source = new EventSource(
      `${STREAM_ENDPOINT}?topic=${encodeURIComponent(question)}`
    );
    let answered = false;
    let timer: ReturnType<typeof setTimeout>;

    // EventSource reconnects by itself after the server hangs up, which would
    // ask the question again. Every way out has to close it.
    const finish = () => {
      clearTimeout(timer);
      source.close();
      setBusy(false);
    };
    const fail = (reason: string) => {
      append(answered ? `\n\n_${reason}_` : reason);
      finish();
    };
    const waitAgain = () => {
      clearTimeout(timer);
      timer = setTimeout(
        () => fail("The assistant took too long. Please try again."),
        IDLE_TIMEOUT
      );
    };

    source.addEventListener("chunk", (event: MessageEvent<string>) => {
      append(JSON.parse(event.data) as string);
      answered = true;
      waitAgain();
    });
    source.addEventListener("failed", (event: MessageEvent<string>) => {
      console.error("Assistant error:", event.data);
      fail("The assistant is not available right now. Please try again later.");
    });
    source.addEventListener("end", finish);
    source.onerror = () =>
      fail("Could not reach the assistant. Please try again.");

    stop.current = finish;
    waitAgain();
  }, []);

  return { messages, busy, ask };
}
