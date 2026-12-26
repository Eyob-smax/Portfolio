import { useEffect, useState } from "react";
import { profile } from "@/content";
import { BASE_URL } from "@/lib/config";

interface Post {
  id: number;
  post: string;
  post_link: string | null;
  createdAt: string;
  PostTag: { Tag: { tag: string } }[];
}

const SHOWN = 6;

const MAX_TITLE = 90;

/** Posts open with "Article of the day"; the real title is the next line. */
function split(post: string): { title: string; text: string } {
  const [first = "", ...rest] = post
    .replace(/^\s*article of the day\W*/i, "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  if (first.length <= MAX_TITLE) return { title: first, text: rest.join(" ") };

  // A long first line is a paragraph: use its first sentence, or cut at a word.
  const sentence = /^.{20,90}?[.!?](?=\s+[A-Z])/.exec(first)?.[0];
  if (sentence) {
    return { title: sentence, text: [first.slice(sentence.length), ...rest].join(" ").trim() };
  }
  const cut = first.slice(0, MAX_TITLE).replace(/\s+\S*$/, "");
  return { title: `${cut}…`, text: [`…${first.slice(cut.length).trim()}`, ...rest].join(" ") };
}

/** The same article was sometimes published twice; keep the newest. */
const withoutRepeats = (posts: Post[]) =>
  posts.filter((p, i) => posts.findIndex((q) => q.post === p.post) === i);

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function Journal() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${BASE_URL}/posts?max=${SHOWN * 2}`, { signal: controller.signal })
      .then(async (res) => {
        const data: unknown = await res.json();
        if (!res.ok || !Array.isArray(data)) throw new Error("Bad response");
        setPosts(withoutRepeats(data as Post[]).slice(0, SHOWN));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const [latest, ...older] = posts ?? [];
  return (
    <section id="journal" className="wrap py-10 lg:py-16">
      <div data-wire className="sheet overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-mist p-5 sm:px-8">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Latest from DevWithEyob</h2>
            <p className="mt-1 text-muted">I write here for other developers, on Telegram.</p>
          </div>
          <a href={profile.channel} target="_blank" rel="noopener noreferrer" className="btn bg-teal text-white hover:bg-press">
            Join the channel
          </a>
        </div>

        {/* Reserves about the height of the list, so links to sections below land correctly. */}
        <div className="min-h-[34rem] lg:min-h-[26rem]">
          {failed && (
            <p className="p-8 text-muted">
              The articles could not be loaded. You can read them{" "}
              <a className="text-link underline" href={profile.channel}>
                on Telegram
              </a>
              .
            </p>
          )}
          {!failed && !posts && <p className="p-8 text-muted">Loading articles…</p>}
          {posts?.length === 0 && <p className="p-8 text-muted">No articles yet.</p>}
          {latest && (
            <div className="grid lg:grid-cols-[1.1fr_1fr]">
              <Latest post={latest} />
              <ul className="max-lg:border-t lg:border-l border-line">
                {older.map((post, i) => (
                  <li
                    key={post.id}
                    className="group relative border-line px-5 py-4 transition-colors not-first:border-t hover:bg-mist sm:px-8"
                  >
                    <div className="animate-deal" style={{ animationDelay: `${200 + i * 110}ms` }}>
                      <h3 className="text-lg font-bold">
                        <ArticleLink post={post} />
                      </h3>
                      <p className="mt-0.5 text-[0.95rem] text-muted">{formatDate(post.createdAt)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ArticleLink({ post }: { post: Post }) {
  return (
    <a
      href={post.post_link ?? profile.channel}
      target="_blank"
      rel="noopener noreferrer"
      className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
    >
      {split(post.post).title}
    </a>
  );
}

function Latest({ post }: { post: Post }) {
  return (
    <article className="group relative flex animate-deal flex-col p-5 sm:p-8">
      <p className="text-muted">{formatDate(post.createdAt)}</p>
      <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.3rem)] font-bold">
        <ArticleLink post={post} />
      </h3>
      <p className="mt-4 line-clamp-7 text-lg text-muted">{split(post.post).text}</p>
      <p className="mt-auto pt-5 font-semibold text-link">Read the article</p>
    </article>
  );
}
