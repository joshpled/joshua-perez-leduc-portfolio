import type { Metadata } from "next";
import Link from "next/link";
import { StudioShell } from "@/app/studio-shell";

export const metadata: Metadata = {
  title: "Pricing | All-Purpose Apps",
  description: "Project rates for restaurant websites, menus, and software.",
  alternates: { canonical: "https://allpurposeapps.com/pricing" },
};
export default function Page() {

  return <StudioShell page="pricing">
    <section className="page-title price-title">
        <div className="wrap">
        <p className="mono">Project pricing</p>
        <h1>Know what it costs.</h1>
        <p className="sub">These ranges help you plan. You get a written scope and quote before work starts.</p></div></section>
        <div className="wrap price-sheets">
        <section className="rate-sheet" id="design-rates">
        <h2>Design</h2><dl>
        <div><dt>Menu or promotional piece</dt><dd className="rate">$250–$400</dd><dd className="hint">A scoped menu, flyer, or promotional asset.</dd></div></dl></section>
        <section className="rate-sheet" id="website-rates">
        <h2>Websites</h2><dl>
        <div><dt>One-page website</dt><dd className="rate">$650–$950</dd><dd className="hint">A focused page for your business or offer.</dd></div>
        <div><dt>Full restaurant website</dt><dd className="rate">$1,500–$3,500</dd><dd className="hint">Multiple pages for menus, reservations, private events, and contact.</dd></div></dl></section>
        <section className="rate-sheet" id="software-rates">
        <h2>Software &amp; support</h2><dl>
        <div><dt>Simple automation</dt><dd className="rate">From $1,250</dd><dd className="hint">One defined workflow.</dd></div>
        <div><dt>Custom management platform</dt><dd className="rate">From $3,500</dd><dd className="hint">A workspace tailored to your team.</dd></div>
        <div><dt>Maintenance</dt><dd className="rate">$99–$250 / month</dd><dd className="hint">Optional ongoing updates.</dd></div></dl></section></div>
        <section className="wrap price-note">
        <div className="faq"><details><summary>What affects the quote?</summary>
        <p>Scope, content, integrations, and custom work. Hosting and third-party fees are quoted separately when they apply.</p></details><details><summary>Can I start with one small project?</summary>
        <p>Yes. A menu, one landing page, or a single workflow can be its own project.</p></details></div>
        <p className="price-cta"><Link className="pill" href="/contact">Ask about your project</Link></p></section>
  </StudioShell>;
}
