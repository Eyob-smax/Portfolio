import { Outlet, ScrollRestoration } from "react-router";
import AskAi from "@/components/AskAi";
import Header from "@/components/Header";
import { profile } from "@/content";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="border-t border-line bg-mist">
        <p className="wrap py-8 pb-24 sm:pb-8">
          © {new Date().getFullYear()} {profile.name}, {profile.location}
        </p>
      </footer>
      <AskAi />
      <ScrollRestoration />
    </>
  );
}
