import type { Metadata } from "next";
import Link from "next/link";
import { StudioShell } from "@/app/studio-shell";

export const metadata: Metadata = {
  title: "About Joshua James | All-Purpose Apps",
  description: "Meet Joshua James, the New York restaurant professional and software developer behind All-Purpose Apps.",
  alternates: { canonical: "https://allpurposeapps.com/about" },
};

export default function AboutPage() {
  return <StudioShell page="about">
    <section className="page-title about-title">
      <div className="wrap about-title-grid">
        <div><p className="mono">Founder · All-Purpose Apps</p><h1>I’m Joshua James.</h1></div>
        <p className="sub">I’ve worked the restaurant floor and written the software. All-Purpose Apps is where those two jobs meet.</p>
      </div>
    </section>
    <section className="wrap section about-story" aria-labelledby="about-story-title">
      <div><p className="mono">A little about me</p><h2 id="about-story-title">Good tech should make service easier.</h2></div>
      <div>
        <p>I’ve worked in New York restaurants as a server and sommelier, and I’ve helped manage private events. On a busy shift, nobody wants to hunt through an email thread to find out whether a party is confirmed.</p>
        <p>That’s the kind of problem I like building for. For F.Y.C., I made an events app that brings inquiries, estimates, and booking status into one place.</p>
        <p>I work directly with you. Sometimes the right answer is a better menu or a clearer website. Sometimes it’s a tool your team opens before every shift.</p>
        <div className="about-actions"><Link className="pill" href="/contact">Start a project</Link><Link className="pill quiet" href="/work#events-manager">See the F.Y.C. project</Link></div>
      </div>
    </section>
  </StudioShell>;
}
