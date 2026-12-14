/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode } from "react";

const routes = [
  { href: "/work", label: "Work", key: "work" },
  { href: "/services", label: "Services", key: "services" },
  { href: "/pricing", label: "Pricing", key: "pricing" },
  { href: "/about", label: "About", key: "about" },
  { href: "/contact", label: "Start a project", key: "contact" },
] as const;
export function StudioShell({ page, children }: { page: "home" | typeof routes[number]["key"]; children: ReactNode }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap head">
      <Link className="logo" href="/"><img src="/brand/horizontal-primary.svg" width="151" height="35" alt="All-Purpose Apps home" /></Link>
      <nav className="nav" aria-label="Main">{routes.map(({ href, label, key }) => (
        <Link href={href} key={href} aria-current={page === key ? "page" : undefined} className={key === "contact" ? "pill" : undefined}>{label}</Link>
      ))}</nav>
    </div></header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer><div className="wrap foot"><p><strong>All-Purpose Apps</strong> · New York City</p>
      <div className="links"><Link href="/work">Work</Link><Link href="/pricing">Pricing</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div>
    </div></footer>
  </>;
}
