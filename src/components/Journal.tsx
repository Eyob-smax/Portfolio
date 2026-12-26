import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { profile } from "@/content";
import { BASE_URL } from "@/lib/config";

interface Post {
  id: number;
  post: string;
  post_link: string | null;
  createdAt: string;
}

interface Article {
  id: number;
  title: string;
  paragraphs: string[];
  date: string;
  link: string;
  /** The post ended by pointing at a link, which only Telegram keeps. */
  pointsElsewhere: boolean;
}

/** The most the API returns. */
const LOADED = 50;
const STEP = 6;
const MAX_TITLE = 90;
/** Anything shorter is a remark, not something to read. */
const MIN_LENGTH = 120;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/** Posts open with "Article of the day"; the real title is the next line. */
function toArticle({ id, post, post_link, createdAt }: Post): Article {
  const lines = post
    .replace(/^\s*article of the day\W*/i, "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const end = lines.at(-1) ?? "";
  const pointsElsewhere = lines.length > 1 && end.length < 80 && /👉|\[\s*link\s*\]/i.test(end);
  if (pointsElsewhere) lines.pop();

  const [first = "", ...rest] = lines;
  const base = { id, date: formatDate(createdAt), link: post_link ?? profile.channel, pointsElsewhere };
  if (first.length <= MAX_TITLE) return { ...base, title: first, paragraphs: rest };

  // A long first line is a paragraph: its first sentence, or a cut at a word, makes the title.
  const sentence = /^.{20,90}?[.!?](?=\s+[A-Z])/.exec(first)?.[0];
  if (sentence) return { ...base, title: sentence, paragraphs: [first.slice(sentence.length).trim(), ...rest] };
  return { ...base, title: `${first.slice(0, MAX_TITLE).replace(/\s+\S*$/, "")}…`, paragraphs: lines };
}

/** The same article was sometimes published twice; keep the newest. */
const toArticles = (posts: Post[]) =>
  posts
    .filter((p, i) => p.post.length >= MIN_LENGTH && posts.findIndex((q) => q.post === p.post) === i)
    .map(toArticle);

export default function Journal() {
  const [articles, setArticles] = useState<Article[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [shown, setShown] = useState(STEP);
  // The newest article starts as a preview; choosing one opens it in full.
  const [chosen, setChosen] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${BASE_URL}/posts?max=${LOADED}`, { signal: controller.signal })
      .then(async (res) => {
        const data: unknown = await res.json();
        if (!res.ok || !Array.isArray(data)) throw new Error("Bad response");
        setArticles(toArticles(data as Post[]));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const open = articles?.find(({ id }) => id === chosen) ?? articles?.[0];

  function choose(id: number, event: MouseEvent<HTMLElement>) {
    const row = event.currentTarget;
    flushSync(() => setChosen(id));
    // On a phone, closing a long article above can push the new one off the screen.
    if (row.getBoundingClientRect().top < 80) row.scrollIntoView();
  }

  return (
    <section id="journal" className="wrap py-10 lg:py-16">
      <div data-wire className="sheet overflow-clip">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-mist p-5 sm:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Latest from DevWithEyob</h2>
            <p className="mt-1 text-muted">I write for other developers. Pick an article to read it here.</p>
          </div>
          <a href={profile.channel} target="_blank" rel="noopener noreferrer" className="btn border border-teal bg-paper hover:bg-chip">
            Follow on Telegram
          </a>
        </div>

        {/* Reserves about the height of the list, so links to sections below land correctly. */}
        <div className="min-h-[34rem] lg:min-h-[30rem]">
          {failed && (
            <p className="p-8 text-muted">
              The articles could not be loaded. You can read them{" "}
              <a className="text-link underline" href={profile.channel}>
                on Telegram
              </a>
              .
            </p>
          )}
          {!failed && !articles && <p className="p-8 text-muted">Loading articles…</p>}
          {articles?.length === 0 && <p className="p-8 text-muted">No articles yet.</p>}
          {articles && open && (
            <div className="grid lg:grid-cols-[1.25fr_1fr]">
              <div className="max-lg:hidden" aria-live="polite">
                <div className="sticky top-20 p-8">
                  <Reader key={open.id} article={open} full={chosen !== null} onOpen={(e) => choose(open.id, e)} heading />
                </div>
              </div>
              <div className="border-line lg:border-l">
                <ul>
                  {articles.slice(0, shown).map((article, i) => {
                    const active = article === open;
                    return (
                      <li key={article.id} className={`border-line not-first:border-t ${active ? "bg-mist" : ""}`}>
                        <button
                          type="button"
                          aria-expanded={active}
                          onClick={(e) => choose(article.id, e)}
                          className="group grid w-full grid-cols-[1rem_1fr] gap-x-4 px-5 py-4 text-left transition-colors hover:bg-mist sm:px-7"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 size-4 rounded-full border-2 border-teal-deep transition duration-300 ${
                              active ? "bg-lamp shadow-[0_0_12px_4px] shadow-lamp/60" : "bg-paper group-hover:bg-lamp"
                            }`}
                          />
                          <span className="animate-deal" style={{ animationDelay: `${(i % STEP) * 90}ms` }}>
                            <span className="block font-display text-lg leading-snug font-bold underline-offset-4 group-hover:underline">
                              {article.title}
                            </span>
                            <span className="mt-0.5 block text-[0.95rem] text-muted">{article.date}</span>
                          </span>
                        </button>
                        {active && (
                          <div className="px-5 pb-6 sm:px-7 lg:hidden">
                            <Reader article={article} full={chosen !== null} onOpen={(e) => choose(article.id, e)} />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
                {shown < articles.length && (
                  <div className="border-t border-line p-5 sm:px-7">
                    <button type="button" onClick={() => setShown(shown + STEP)} className="btn w-full bg-chip hover:bg-line">
                      Show older articles
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface ReaderProps {
  article: Article;
  full: boolean;
  onOpen: (event: MouseEvent<HTMLElement>) => void;
  /** Beside the list the reader needs its own title; inside the list the button is the title. */
  heading?: boolean;
}

function Reader({ article, full, onOpen, heading = false }: ReaderProps) {
  const { title, paragraphs, date, link, pointsElsewhere } = article;
  return (
    <article className="animate-deal">
      {heading && (
        <>
          <p className="text-muted">{date}</p>
          <h3 className="mt-2 text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold">{title}</h3>
        </>
      )}
      <div className={`max-w-[62ch] space-y-4 text-lg wrap-anywhere ${heading ? "mt-5" : ""}`}>
        {(full ? paragraphs : paragraphs.slice(0, 1)).map((text, i) => (
          <p key={i} className={full ? "" : "line-clamp-8"}>
            {text}
          </p>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {!full && (
          <button type="button" onClick={onOpen} className="btn bg-teal text-white hover:bg-press">
            Read the article
          </button>
        )}
        {full && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-link underline underline-offset-4">
            {pointsElsewhere ? "Find the original link on Telegram" : "Discuss it on Telegram"}
          </a>
        )}
      </div>
    </article>
  );
}
