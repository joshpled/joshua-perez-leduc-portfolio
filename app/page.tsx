/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { StudioShell } from "@/app/studio-shell";

export const metadata: Metadata = {
  title: "All-Purpose Apps | Digital Studio for Restaurants",
  description: "Websites, menus, and booking tools for restaurants.",
  alternates: { canonical: "https://allpurposeapps.com" },
};
export default function Page() {

  return <StudioShell page="home">
    <section className="wrap section statement" aria-labelledby="studio-title">
      <div>
        <h1 id="studio-title">All-Purpose Apps</h1>
        <p className="tagline">Your ideas. Made from scratch.</p>
      </div>
      <p>I build websites and custom tools for restaurants and hospitality businesses.</p>
    </section>
    <section className="front" id="work" aria-labelledby="featured-project">
        <div className="wrap front-grid">
<div className="project-copy">
        <p className="mono" id="featured-project">Featured work · F.Y.C. Events Manager</p>
        <h2><span>Before</span> <span>service.</span></h2>
        <p className="pitch">An app for the team behind every private dinner.</p><Link className="pill light" href="/work#events-manager">See what we built</Link>
        <p className="meta">Actual app screens shown with sample events.</p></div>
<div className="poster-stack" aria-hidden="true">
        <figure className="board-print"><img src="/case-studies/events-board-desktop.png" width="1440" height="900" alt="" /></figure>
        <figure className="day-print"><img src="/case-studies/events-today-mobile.png" width="390" height="844" alt="" /></figure></div>
</div></section>
<section className="wrap section studio-signoff" id="about" aria-labelledby="signoff-title">
  <div className="brand-imprint">
    <img src="/brand/badge-primary.svg" width="1280" height="984" loading="lazy" alt="All-Purpose Apps. Your ideas. Made from scratch." />
  </div>
  <div className="signoff-copy">
    <p className="mono">An independent New York studio</p>
    <h2 id="signoff-title">20 years in hospitality.</h2>
    <p>From back of house to front of house.</p>
    <p>I’m Joshua James. I build websites, menus, and booking tools for restaurants.</p>
    <Link className="pill quiet" href="/about">Meet Joshua</Link>
  </div>
</section>
<div className="cover-index" id="services"><Link href="/services"><span className="mono">For your guests and your team</span>
        <h3>See what I make</h3></Link><Link id="founding-clients" href="/pricing"><span className="mono">Real starting ranges</span>
        <h3>See pricing</h3></Link></div>
        <div className="legacy-anchor" id="contact"><Link href="/contact">Contact All-Purpose Apps</Link></div>
  </StudioShell>;
}
