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

  return (
    <section id="journal" className="wrap py-16 sm:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="section-title">Journal</h2>
          <p className="mt-3 max-w-prose text-muted">
            What I learn and share on my Telegram channel.
          </p>
        </div>
        <a
          href={profile.channel}
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-taxi text-white hover:bg-taxi-deep"
        >
          Follow on Telegram
        </a>
      </div>

      {failed && (
        <p className="mt-10 text-muted">
          The journal could not be loaded. You can read it{" "}
          <a className="text-link underline" href={profile.channel}>
            on Telegram
          </a>
          .
        </p>
      )}
      {!failed && !posts && (
        // About as tall as the list, so links to sections below land correctly.
        <p className="mt-10 min-h-[78rem] text-muted md:min-h-[38rem]">Loading posts…</p>
      )}
      {posts?.length === 0 && <p className="mt-10 text-muted">No posts yet.</p>}

      {posts && posts.length > 0 && (
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {posts.map((post) => {
            const { title, text } = split(post.post);
            return (
              <li key={post.id} className="group relative border-t border-line py-6">
                <p className="text-[0.95rem] text-muted">{formatDate(post.createdAt)}</p>
                <h3 className="mt-1 text-xl font-bold">
                  <a
                    href={post.post_link ?? profile.channel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
                  >
                    {title}
                  </a>
                </h3>
                <p className="mt-2 line-clamp-3 text-muted">{text}</p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
