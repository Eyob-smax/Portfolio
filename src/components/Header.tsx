import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { profile } from "@/content";

const LINKS = [
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["Journal", "/#journal"],
  ["Contact", "/#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 bg-taxi text-white">
      <div className="wrap flex min-h-16 items-center justify-between gap-4">
        <Link to="/" className="font-display text-lg font-bold">
          {profile.name}
        </Link>
        <button
          type="button"
          className="grid size-11 place-items-center sm:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="site-nav"
          className={`${open ? "grid" : "hidden"} absolute inset-x-0 top-full bg-taxi px-[max(5vw,1.25rem)] pb-4 sm:static sm:flex sm:gap-7 sm:p-0`}
        >
          {LINKS.map(([label, to]) => (
            <Link
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
