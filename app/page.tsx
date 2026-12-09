import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

const offers = [
  { number: "01", category: "Design", title: "Menus & marketing", description: "A digital menu or promotional asset that looks as good on a phone as it does in your space.", price: "$250–$400", label: "Project range", action: "Discuss design" },
  { number: "02", category: "Web", title: "One-page website", description: "A mobile-first landing page with your essential information, menu, contact and booking links.", price: "$650–$950", label: "Project range", action: "Discuss a one-page site" },
  { number: "03", category: "Web", title: "Full restaurant website", description: "A thoughtfully structured multi-page website for your venue, menus, events and reservations.", price: "$1,500–$3,500", label: "Project range", action: "Discuss a full website" },
  { number: "04", category: "Systems", title: "Simple automation", description: "A focused tool to make a repetitive task easier: inquiries, forms, dashboards or handoffs.", price: "$1,250", label: "From", action: "Discuss a workflow" },
  { number: "05", category: "Systems", title: "Custom management platform", description: "A purpose-built workspace for your team, with features and delivery milestones defined together.", price: "$3,500", label: "From · Subject to scoping", action: "Discuss a platform" },
  { number: "06", category: "Support", title: "Ongoing maintenance", description: "Planned website updates, routine checks and ongoing support around an agreed monthly scope.", price: "$99–$250", label: "Per month", action: "Discuss maintenance" },
];

const foundingOffers = [
  { title: "Menu or promotion", price: "$175", description: "One digital menu or promotional asset, using supplied content." },
  { title: "One-page website", price: "$350", description: "One focused page with supplied content and essential links." },
  { title: "Simple automation", price: "$750", description: "One straightforward workflow, with a defined scope and deliverable." },
];

const examples = [
  { name: "Boothline", label: "Independent concept · Events", description: "Mobile-first song requests and a host workspace for live events. Interactive product concept; production path documented." },
  { name: "Gatherroll", label: "Private event application", description: "A browser-based guest photo experience, designed to collect event memories without requiring an app-store download." },
];

const steps = [
  ["01", "Tell me what you need.", "One conversation to find the right scope."],
  ["02", "Agree on the plan.", "Clear deliverables and a price before work."],
  ["03", "Review and handoff.", "See it working and know how to use it."],
];

function CaseImage({ src, alt, width, height, label }: { src: string; alt: string; width: number; height: number; label: string }) {
  return <figure className="hp-case-image">
    <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size ${label.toLowerCase()}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
    </a>
    <figcaption>{label}<ArrowUpRight aria-hidden="true" /></figcaption>
  </figure>;
}

function HospitalityCaseStudies() {
  return <div className="hp-case-list">
    <article className="hp-case">
      <div className="hp-case-head"><div><p className="hp-kicker">01 / Custom software · Working V1</p><h3>F.Y.C. Events Manager</h3></div><p>From the first inquiry to event day, a single workspace designed for the people running the show.</p></div>
      <div className="hp-case-description"><div><p className="hp-kicker">The challenge</p><p>Private events have many moving parts: inquiries, estimates, contracts, payment milestones, timelines and service preparation.</p></div><div><p className="hp-kicker">The solution</p><p>A booking pipeline, calendar and daily staff brief in a desktop and mobile workspace, with a separate training environment for practice.</p></div></div>
      <div className="hp-case-proof"><span className="hp-kicker">Actual application</span><span>Fictional training data · Integrations off · Not a production release</span></div>
      <div className="hp-app-shots"><CaseImage src="/case-studies/events-board-desktop.png" alt="Actual Events Manager training board with four booking stages and fictional event cards" width={1440} height={900} label="Booking pipeline · Desktop" /><CaseImage src="/case-studies/events-today-mobile.png" alt="Actual Events Manager training interface on mobile, with service priorities and fictional tasks" width={390} height={844} label="Service desk · Mobile" /></div>
      <details className="hp-more-proof"><summary>See the calendar and mobile booking board</summary><div className="hp-app-shots"><CaseImage src="/case-studies/events-calendar-desktop.png" alt="Actual training calendar for fictional events" width={1440} height={900} label="Calendar · Desktop" /><CaseImage src="/case-studies/events-board-mobile.png" alt="Actual events booking queue on a phone with fictional records" width={390} height={844} label="Booking pipeline · Mobile" /></div></details>
    </article>
    <article className="hp-case">
      <div className="hp-case-head"><div><p className="hp-kicker">02 / Website design &amp; development</p><h3>F.Y.C. website redesign</h3></div><p>Same venue, a reimagined guest experience — from discovering the restaurant to planning a private event.</p></div>
      <div className="hp-case-description"><div><p className="hp-kicker">The challenge</p><p>The current website introduces the venue through video and dense event copy, with key guest actions spread across the experience.</p></div><div><p className="hp-kicker">The proposed upgrade</p><p>A distinctive editorial layout, clear navigation, prominent reservations and menus, plus an event page with venue imagery, an events deck and a direct inquiry path.</p></div></div>
      <div className="hp-case-proof"><span className="hp-kicker">Current website / Proposed redesign</span><span>Actual live-site and local-build captures · Same viewport · Not yet launched</span></div>
      <div className="hp-compare-heading"><h4>Homepage</h4><p>A clearer first impression, with the venue&apos;s identity and booking actions front and center.</p></div>
      <div className="hp-compare hp-compare-desktop"><CaseImage src="/case-studies/homepage-before-desktop.png" alt="Current live F.Y.C. homepage with a video hero and navigation" width={1440} height={900} label="Before · Current live site" /><CaseImage src="/case-studies/homepage-after-desktop.png" alt="Proposed F.Y.C. homepage with editorial typography and prominent reserve and menu buttons" width={1440} height={900} label="After · Proposed redesign" /></div>
      <div className="hp-mobile-compare hp-compare-mobile"><CaseImage src="/case-studies/homepage-before-mobile.png" alt="Current live F.Y.C. homepage on mobile" width={390} height={844} label="Before · Current live site" /><CaseImage src="/case-studies/homepage-after-mobile.png" alt="Proposed F.Y.C. homepage on mobile, with reserve and menu actions" width={390} height={844} label="After · Proposed redesign" /></div>
      <div className="hp-compare-heading"><h4>Private events</h4><p>From a story-led introduction to a photo-led page with clear next steps for event inquiries.</p></div>
      <div className="hp-compare hp-compare-desktop"><CaseImage src="/case-studies/website-before-desktop.png" alt="Current live F.Y.C. private dining and events page with centered long-form text" width={1440} height={900} label="Before · Current live site" /><CaseImage src="/case-studies/website-after-desktop.png" alt="Proposed F.Y.C. private-events page with venue photography, event details and inquiry and PDF deck actions" width={1440} height={900} label="After · Proposed redesign" /></div>
      <div className="hp-mobile-compare hp-compare-mobile"><CaseImage src="/case-studies/website-before-mobile.png" alt="Current live F.Y.C. private events page on mobile" width={390} height={844} label="Before · Current live site" /><CaseImage src="/case-studies/website-after-mobile.png" alt="Proposed F.Y.C. private events page on mobile with venue photography and a persistent inquiry action" width={390} height={844} label="After · Proposed redesign" /></div>
    </article>
  </div>;
}

export default function Home() {
  return (
    <main className="hp" id="top">
      <header className="hp-header">
        <div className="hp-shell hp-header-inner">
          <a href="#top" className="hp-brand" aria-label="All-Purpose Apps home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hp-logo" src="/brand/horizontal-primary.svg" alt="All-Purpose Apps" width="1746" height="400" />
          </a>
          <nav aria-label="Primary navigation" className="hp-nav">
            <a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a>
          </nav>
          <a href="/contact" className="hp-button hp-header-cta">Let&apos;s talk <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </header>

      <section className="hp-hero" aria-labelledby="hp-title">
        <div className="hp-shell hp-hero-grid">
          <div className="hp-hero-copy">
            <p className="hp-kicker"><span className="hp-dot" />New York City · Founder-led digital studio</p>
            <h1 id="hp-title">Digital solutions<br /> <span>for hospitality.</span></h1>
            <p className="hp-tagline">Your ideas. <em>Made from scratch.</em></p>
            <p className="hp-lead">Websites, digital menus, marketing and custom software for the people who make every guest feel at home.</p>
            <div className="hp-actions"><a className="hp-button" href="/contact">Start a project <ArrowUpRight aria-hidden="true" /></a><a className="hp-button hp-button-outline" href="#services">Services &amp; pricing <ArrowDownRight aria-hidden="true" /></a></div>
          </div>
          <aside className="hp-ticket" aria-label="What we make">
            <div className="hp-ticket-top"><span>THE STUDIO / MADE TO ORDER</span><span>NYC</span></div>
            <p className="hp-ticket-number">01 / WHAT WE MAKE</p>
            <h2>Good service starts<br /> before the door.</h2>
            <div className="hp-ticket-rows"><a href="#offer-02"><span>01</span><strong>Websites</strong><ArrowUpRight aria-hidden="true" /></a><a href="#offer-01"><span>02</span><strong>Menus &amp; marketing</strong><ArrowUpRight aria-hidden="true" /></a><a href="#offer-04"><span>03</span><strong>Workflow automation</strong><ArrowUpRight aria-hidden="true" /></a></div>
            <div className="hp-ticket-bottom">Guest-facing <span>+</span> Behind the scenes</div>
          </aside>
        </div>
      </section>
      <div className="hp-rail"><div className="hp-shell hp-rail-inner"><span>Independent restaurants</span><span>Bars &amp; nightlife</span><span>Event spaces</span></div></div>

      <section className="hp-shell hp-section" id="services">
        <div className="hp-section-head"><div><p className="hp-kicker">01 / The essentials</p><h2>Small projects.<br />Meaningful upgrades.</h2></div><p>Clear scope, direct communication and a deliverable you can actually use.</p></div>
        <div className="hp-pricing-intro"><p className="hp-kicker">Standard pricing</p><a className="hp-text-link" href="#founding-clients">See limited founding-client offers <ArrowDownRight aria-hidden="true" /></a></div>
        <div className="hp-offers">
          {offers.map(offer => <article className="hp-offer" id={`offer-${offer.number}`} key={offer.number}><p className="hp-kicker">{offer.number} · {offer.category}</p><h3>{offer.title}</h3><p className="hp-offer-description">{offer.description}</p><div className="hp-price"><span>{offer.label}</span><strong>{offer.price}</strong></div><a className="hp-text-link" href="/contact">{offer.action} <ArrowRight aria-hidden="true" /></a></article>)}
        </div>
        <p className="hp-fine">Estimated ranges and starting prices, subject to agreed scope and confirmation. Hosting, third-party subscriptions and additional support are separate unless included in your quote.</p>
        <aside className="hp-founding" id="founding-clients" aria-labelledby="founding-title">
          <div className="hp-founding-head"><div><p className="hp-kicker">Limited introductory offers</p><h3 id="founding-title">Founding-client pricing.</h3></div><p>Reserved for our first three founding clients only, across all offers. One qualifying, tightly scoped project per client, subject to availability and scope confirmation.</p></div>
          <div className="hp-founding-offers">{foundingOffers.map(offer => <article key={offer.title}><h4>{offer.title}</h4><strong>{offer.price}</strong><p>{offer.description}</p></article>)}</div>
          <div className="hp-founding-footer"><p>Not an unlimited service or a guaranteed rate. Larger projects, extra work and recurring support are quoted separately.</p><a className="hp-button" href="/contact">Ask about founding-client availability <ArrowUpRight aria-hidden="true" /></a></div>
        </aside>
      </section>

      <section className="hp-work hp-section" id="work"><div className="hp-shell">
        <div className="hp-section-head"><div><p className="hp-kicker">02 / Selected work</p><h2>Built for the way<br />service really works.</h2></div><p>Real design and development work, with the actual interface and a clear account of what changed.</p></div>
        <HospitalityCaseStudies />
        <div className="hp-examples-heading"><p className="hp-kicker">Additional projects</p></div><div className="hp-examples">{examples.map(example => <article key={example.name}><p className="hp-kicker">{example.label}</p><h3>{example.name}</h3><p>{example.description}</p></article>)}</div>
      </div></section>

      <section className="hp-shell hp-section" id="about">
        <div className="hp-founder"><div><p className="hp-kicker">03 / Meet the maker</p><h2>I know that hospitality doesn&apos;t stop when the doors close.</h2></div><div className="hp-founder-body"><p>I&apos;m Joshua Perez Leduc, the founder and developer behind All-Purpose Apps. Working in hospitality has taught me what happens behind the scenes: small teams wearing many hats, busy shifts and details that have to be right.</p><p>I bring that same attention to digital work. You work directly with me, from a quick menu update to a custom tool that fits the way your team operates. Good technology should make service easier, not add another thing to manage.</p><p className="hp-signature"><strong>Joshua Perez Leduc</strong><span>Founder · All-Purpose Apps LLC</span></p></div></div>
        <ol className="hp-process">{steps.map(([number, title, description]) => <li key={number}><span>{number}</span><div><strong>{title}</strong><p>{description}</p></div></li>)}</ol>
      </section>

      <section className="hp-contact hp-section" id="contact"><div className="hp-shell hp-contact-inner"><div><p className="hp-kicker">04 / Let&apos;s get to work</p><h2>What&apos;s on your plate?</h2><p>Tell me what you&apos;re trying to improve. We can start small and build from there.</p></div><div className="hp-contact-actions"><a href="/contact" className="hp-button hp-button-light">Start a conversation <ArrowUpRight aria-hidden="true" /></a><a className="hp-email" href="mailto:info@allpurposeapps.com">info@allpurposeapps.com</a></div></div></section>
      <footer className="hp-footer"><div className="hp-shell hp-footer-inner"><span>© All-Purpose Apps LLC · New York City</span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
