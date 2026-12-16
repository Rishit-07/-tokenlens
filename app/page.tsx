import Image from "next/image";
import { benefits, faqs, providers, steps } from "./landing-content";

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="TokenLens home">
      <span className="brand-lens" aria-hidden="true" />
      <span>Token<strong>Lens</strong></span>
    </a>
  );
}

function SiteHeader() {
  return (
    <header className="site-header content-width" id="top">
      <nav className="masthead" aria-label="Main navigation">
        <a className="nav-link nav-why" href="#why">Why TokenLens</a>
        <Wordmark />
        <div className="nav-right flex items-center">
          <a className="nav-link" href="#how-it-works">How it works</a>
          <a className="nav-link" href="#faq">FAQ</a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero content-width" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker">The LLM cost optimizer</p>
        <h1 id="hero-title">
          Stop spending more than you should <span className="brush-highlight">on AI.</span>
        </h1>
        <p className="hero-description">
          Compare AI models, uncover hidden costs and discover how much your business could save.
        </p>
        <a className="primary-link" href="#how-it-works" aria-describedby="calculator-note">
          Calculate my savings <span aria-hidden="true">↗</span>
        </a>
        <p className="hero-note" id="calculator-note">Calculator in development</p>
      </div>
      <figure className="hero-art">
        <picture>
          <source media="(max-width: 720px)" srcSet="/developer-small.webp" />
          <Image
            src="/developer.webp"
            alt="A developer examines a long receipt with a magnifying glass beside a laptop."
            width={1080}
            height={864}
            unoptimized
            fetchPriority="high"
            loading="eager"
          />
        </picture>
      </figure>
    </section>
  );
}

function ProviderStrip() {
  return (
    <section className="provider-strip content-width" aria-labelledby="provider-title">
      <h2 className="eyebrow" id="provider-title">Planned calculator support</h2>
      <ul className="provider-list" role="list">
        {providers.map((provider) => <li key={provider}>{provider}</li>)}
      </ul>
    </section>
  );
}

function Benefits() {
  return (
    <section className="benefits content-width" id="why" aria-labelledby="why-title">
      <h2 className="section-title text-center" id="why-title">Why TokenLens?</h2>
      <ul className="benefit-list" role="list">
        {benefits.map(({ icon, title, description }) => (
          <li key={title}>
            <span className={`benefit-icon icon-${icon}`} aria-hidden="true"><i /></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="how content-width" id="how-it-works" aria-labelledby="how-title">
      <div className="how-intro">
        <h2 className="section-title" id="how-title">How it works</h2>
        <p>Three steps in the planned calculator.</p>
        <Image
          className="how-art"
          src="/cost-notes.webp"
          alt=""
          width={440}
          height={330}
          unoptimized
        />
      </div>
      <ol className="steps" role="list">
        {steps.map(({ title, description }, index) => (
          <li key={title}>
            <span className="step-number" aria-hidden="true">0{index + 1}</span>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Questions() {
  return (
    <section className="faq content-width" id="faq" aria-labelledby="faq-title">
      <h2 className="section-title" id="faq-title">Frequently asked questions</h2>
      <div className="faq-list">
        {faqs.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}<span className="faq-indicator" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="paper">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <ProviderStrip />
        <Benefits />
        <HowItWorks />
        <Questions />
      </main>
      <footer className="site-footer content-width">
        <Wordmark />
        <a className="nav-link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  );
}
