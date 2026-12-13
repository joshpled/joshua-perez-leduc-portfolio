import type { Metadata } from "next";
import { StudioShell } from "@/app/studio-shell";
import { CONTACT_EMAIL, contactConfigured } from "@/lib/contact";
import ContactForm from "./contact-form";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact | All-Purpose Apps",
  description: "Tell Joshua Leduc what you are building or what could work better.",
  alternates: { canonical: "https://allpurposeapps.com/contact" },
};
export default function Page() {
  const enabled = contactConfigured(process.env);
  return <StudioShell page="contact">
    <section className="page-title contact-head">
        <div className="wrap">
        <p className="mono">Start a project</p>
        <h1>Tell me what’s on your plate.</h1>
        <p className="sub">A link to your site or a few lines about what needs fixing is enough.</p></div></section>
<div className="wrap contact-page">
        <aside className="contact-letter">
        <p className="mono">A note from Joshua</p>
        <h3>You don’t need a brief.</h3>
        <p>Tell me where guests get stuck or what your team keeps doing by hand. We can start there.</p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></aside>
<section aria-label="Project inquiry" className="form">
        <div className="form-head">
        <h2>Project inquiry</h2></div>{enabled ? <ContactForm siteKey={process.env.TURNSTILE_SITE_KEY!} contactEmail={CONTACT_EMAIL} /> : <p className="form-notice">The form is temporarily unavailable. <a href={`mailto:${CONTACT_EMAIL}`}>Email me directly</a> to start the conversation.</p>}<p className="contact-privacy">Please leave out passwords, payment details, and sensitive documents. I use your details to respond to your inquiry.</p></section></div>
  </StudioShell>;
}
