"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { Logo } from "./Ui";
import { BookOpen, Compass, Plus, House, ClipboardList, LayoutTemplate, UserRound } from "lucide-react";

export default function Nav() {
  const path = usePathname() || "/";
  const { session, authModal } = useApp();
  const on = (href) => (path === href || (href !== "/" && path.startsWith(href + "/")) ? "on" : "");

  return (
    <header className="nav-shell">
      <nav className="nav" aria-label="Primary navigation">
        <div className="nav-in">
          <Link className="logo" href="/" aria-label="EzeeTik Home">
            <span className="brand-logo"><Logo /></span>
          </Link>
          <div className="nav-links">
            <Link href="/discover" className={on("/discover")}><Compass size={16} strokeWidth={1.65} aria-hidden="true" /> Explore</Link>
            <Link href="/survey-templates" className={on("/survey-templates")}><LayoutTemplate size={16} strokeWidth={1.65} aria-hidden="true" /> Templates</Link>
            <Link href="/blog" className={on("/blog")}><BookOpen size={16} strokeWidth={1.65} aria-hidden="true" /> Blog</Link>
            <Link href="/dashboard" className={on("/dashboard")}><ClipboardList size={16} strokeWidth={1.65} aria-hidden="true" /> My surveys</Link>
          </div>
          <div className="nav-right">
            {session ? (
              <Link href={`/profile/${encodeURIComponent(session.name)}`} className="me-chip">
                <i aria-hidden="true">{session.name[0] || "?"}</i>{session.name}
              </Link>
            ) : (
              <button type="button" className="btn btn-g btn-s hide-m" onClick={() => authModal("in")}>Sign in</button>
            )}
            <Link className="btn btn-p btn-s" href="/create"><Plus size={16} strokeWidth={1.65} aria-hidden="true" /> Create</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

export function TabBar() {
  const path = usePathname() || "/";
  const { session, authModal } = useApp();
  const on = (href) => (path === href || (href !== "/" && path.startsWith(href + "/")) ? "on" : "");

  return (
    <nav className="tabbar" aria-label="Mobile navigation">
      <Link href="/" className={on("/")}><House size={20} strokeWidth={1.65} aria-hidden="true" /><span>Home</span></Link>
      <Link href="/discover" className={on("/discover")}><Compass size={20} strokeWidth={1.65} aria-hidden="true" /><span>Explore</span></Link>
      <Link href="/create" className="plus" aria-label="Create survey"><Plus size={20} strokeWidth={1.75} aria-hidden="true" /></Link>
      <Link href="/survey-templates" className={on("/survey-templates")}><LayoutTemplate size={20} strokeWidth={1.65} aria-hidden="true" /><span>Templates</span></Link>
      {session ? (
        <Link href="/dashboard" className={on("/dashboard")}><ClipboardList size={20} strokeWidth={1.65} aria-hidden="true" /><span>Mine</span></Link>
      ) : (
        <button
          type="button"
          className="tabbar-btn"
          onClick={() => authModal("in")}
        >
          <UserRound size={20} strokeWidth={1.65} aria-hidden="true" /><span>Sign in</span>
        </button>
      )}
    </nav>
  );
}
