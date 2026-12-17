/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { FycCampaign } from "./fyc-campaign";
import { StudioShell } from "@/app/studio-shell";

export const metadata: Metadata = {
  title: "Work | All-Purpose Apps",
  description: "See the F.Y.C. Events Manager, website concept, and campaign creative.",
  alternates: { canonical: "https://allpurposeapps.com/work" },
};
export default function Page() {

  return <StudioShell page="work">
    <section className="page-title work-title">
        <div className="wrap">
        <p className="mono">Studio portfolio</p>
        <h1>See the work.</h1>
        <p className="sub">An events app, a website concept, and campaign creative for F.Y.C.</p></div></section>
<div className="wrap case-book">
        <nav className="jump" aria-label="Projects"><a className="pill quiet" href="#events-manager">Events Manager</a><a className="pill quiet" href="#website-concept">Website concept</a><a className="pill quiet" href="#campaign-creative">Campaign creative</a></nav>
<article className="work-chapter" id="events-manager">
        <div className="work-lead">
        <div>
        <p className="mono">Working app · Sample events</p>
        <h2>F.Y.C. Events Manager</h2></div>
        <p>Put each private event in one place. The team can see what needs an estimate, what’s waiting on a contract, and what needs attention before service.</p></div>
<div className="shot-spread">
        <figure><a href="/case-studies/events-board-desktop.png"><img src="/case-studies/events-board-desktop.png" width="1440" height="900" alt="Actual F.Y.C. Events Manager booking board showing sample events by stage" /></a><figcaption>From new inquiries to confirmed bookings</figcaption></figure>
        <figure><a href="/case-studies/events-today-mobile.png"><img src="/case-studies/events-today-mobile.png" width="390" height="844" loading="lazy" alt="Actual F.Y.C. events app on mobile showing a sample hold that expired" /></a><figcaption>What needs attention today</figcaption></figure></div></article>
<article className="work-chapter" id="website-concept">
        <div className="work-lead">
        <div>
        <p className="mono">Design proposal · Not launched</p>
        <h2>F.Y.C. website concept</h2></div>
        <p>A new front door for the restaurant. The proposed homepage brings reservations, menus, and hours into the first screen.</p></div>
        <div className="compare">
        <figure><a href="/case-studies/homepage-before-mobile.png"><img src="/case-studies/homepage-before-mobile.png" width="390" height="844" loading="lazy" alt="Existing F.Y.C. homepage at time of capture" /></a><figcaption>Original homepage</figcaption></figure>
        <figure><a href="/case-studies/homepage-after-mobile.png"><img src="/case-studies/homepage-after-mobile.png" width="390" height="844" loading="lazy" alt="Proposed F.Y.C. homepage with reservations, menus, and hours" /></a><figcaption>Proposed homepage</figcaption></figure></div></article><FycCampaign /><Link className="pill" href="/contact">Talk about your project</Link></div>
  </StudioShell>;
}
