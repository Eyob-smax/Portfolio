import { BadgeCheck, Lightbulb, LightbulbOff, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiGithub } from "react-icons/si";
import { Link } from "react-router";
import { profile } from "@/content";
import { toggleLights, useLights } from "@/lib/lights";

const GITHUB_USER = "Eyob-smax";
const LINKS = [
  ["Articles", "/#journal"],
  ["Story", "/#story"],
  ["Projects", "/#projects"],
  ["Skills", "/#skills"],
  ["Contact", "/#contact"],
];

function GitHubPill() {
  const [counts, setCounts] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${GITHUB_USER}`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) return;
        const user = (await res.json()) as { public_repos: number; followers: number };
        setCounts(`${user.public_repos} repos, ${user.followers} followers`);
      })
      .catch(() => {
        // The link is enough without the numbers.
      });
    return () => controller.abort();
  }, []);

  return (
    <a
      href={`https://github.com/${GITHUB_USER}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-11 items-center gap-2.5 rounded-full bg-chip px-4 text-[0.95rem] font-medium hover:bg-line"
    >
      <SiGithub size={20} aria-hidden="true" />
      <span className="whitespace-nowrap max-sm:sr-only">@{GITHUB_USER}</span>
      {counts && <span className="text-muted max-lg:hidden">{counts}</span>}
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const lit = useLights();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bar">
      <div className="flex min-h-16 items-center justify-between gap-4 px-[max(2.5vw,1.25rem)]">
        <Link to="/" className="flex min-h-11 items-center gap-2 text-lg font-bold whitespace-nowrap">
          <BadgeCheck className="fill-[#8bc34a] text-bar" size={28} aria-hidden="true" />
          {profile.name}
        </Link>
        <nav
          id="site-nav"
          className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-full border-b border-line bg-bar px-5 pb-4 md:static md:flex md:gap-7 md:border-0 md:p-0`}
        >
          {LINKS.map(([label, to]) => (
            <Link
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center font-semibold underline-offset-8 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            type="button"
            role="switch"
            aria-checked={lit}
            aria-label="Page lights"
            onClick={(event) => toggleLights(event.currentTarget)}
            className="grid size-11 place-items-center rounded-full hover:bg-chip"
          >
            {lit ? <Lightbulb size={22} /> : <LightbulbOff size={22} />}
          </button>
          <GitHubPill />
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
