import type { Metadata } from "next";
import Link from "next/link";
import { StudioShell } from "@/app/studio-shell";

export const metadata: Metadata = {
  title: "Services | All-Purpose Apps",
  description: "Website, menu and custom software services for restaurants.",
  alternates: { canonical: "https://allpurposeapps.com/services" },
};
export default function Page() {

  return <StudioShell page="services">
    <section className="page-title services-title">
        <div className="wrap">
        <p className="mono">What I make</p>
        <h1>One fix or the whole thing.</h1>
        <p className="sub">Pick what needs to work better first. No rebuild required.</p></div></section>
        <div className="chapters">
        <article className="chapter">
        <div className="chapter-art"><svg viewBox="0 0 120 100" fill="none" aria-hidden="true"><rect x="8" y="11" width="104" height="76" rx="7" stroke="currentColor" strokeWidth="5"/><path d="M8 30h104M19 21h4m7 0h4m7 0h4M24 46h36M24 56h50M24 66h36" stroke="currentColor" strokeWidth="4"/><path d="M81 65l15-20 12 15v17H81z" fill="#fbe397"/></svg></div>
        <div className="chapter-text">
        <h2>Websites</h2>
        <p>Give guests an easy way to find the menu, book a table, or ask about private dining. Start with one page or build a full site.</p><Link className="jump-link" href="/pricing#website-rates">See website rates</Link></div></article>
        <article className="chapter">
        <div className="chapter-art"><svg viewBox="0 0 120 100" fill="none" aria-hidden="true"><path d="M33 9h69v76H33z" stroke="currentColor" strokeWidth="4" fill="#fbe397" transform="rotate(8 67 47)"/><path d="M19 16h69v76H19z" stroke="currentColor" strokeWidth="4" fill="#fffdf6" transform="rotate(-10 53 54)"/><path d="M33 38l36-6M34 49l27-5m-24 16 34-6m-32 16 19-3" stroke="currentColor" strokeWidth="3"/></svg></div>
        <div className="chapter-text">
        <h2>Menus &amp; marketing</h2>
        <p>Readable menus, private event decks, and promotional pieces that feel like they came from your restaurant.</p><Link className="jump-link" href="/pricing#design-rates">See design rates</Link></div></article>
        <article className="chapter">
        <div className="chapter-art"><svg viewBox="0 0 120 100" fill="none" aria-hidden="true"><path d="M61 25v49M32 50h56" stroke="currentColor" strokeWidth="5"/><rect x="49" y="6" width="25" height="22" rx="5" fill="#fffdf6" stroke="currentColor" strokeWidth="4"/><rect x="49" y="71" width="25" height="22" rx="5" fill="#ff5b3e" stroke="currentColor" strokeWidth="4"/><rect x="8" y="39" width="25" height="22" rx="5" fill="#fbe397" stroke="currentColor" strokeWidth="4"/><rect x="87" y="39" width="25" height="22" rx="5" fill="#fffdf6" stroke="currentColor" strokeWidth="4"/></svg></div>
        <div className="chapter-text">
        <h2>Software &amp; automation</h2>
        <p>Route event inquiries, keep follow-ups straight, or build a shared workspace for estimates and contracts.</p><Link className="jump-link" href="/work#events-manager">See the events app</Link></div></article></div>
  </StudioShell>;
}
