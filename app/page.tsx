import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Compass,
  Handshake,
  Landmark,
  LineChart,
  ShieldCheck,
} from "lucide-react";
import ContactForm from "./components/ContactForm";
import { BrandLogo } from "./components/Logo";
import MobileNav from "./components/MobileNav";
import ScrollReveal from "./components/ScrollReveal";
import {
  approach,
  audiences,
  philosophy,
  proofPoints,
  sectors,
  serviceGroups,
} from "./content";

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="brand brandLogoLink" href="#top" aria-label="KOC360 home">
          <BrandLogo className="brandLogoFull" />
          <BrandLogo className="brandLogoCompact" compact />
        </a>
        <nav className="mainNav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#philosophy">Philosophy</a>
          <a href="#approach">Approach</a>
          <a href="#founder">Founder</a>
        </nav>
        <div className="headerActions">
          <a className="navCta" href="#contact">
            Consultation
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <MobileNav />
        </div>
      </header>

      <section className="hero" id="top">
        <Image
          className="heroImage"
          src="/images/koc360-capital-strategy-hero.png"
          alt="Executive boardroom table with capital strategy documents and development plans"
          fill
          loading="eager"
          priority
          sizes="100vw"
        />
        <div className="heroShade" />
        <div className="heroInner">
          <p className="eyebrow">Kunle Olabode Consulting Limited</p>
          <h1>KOC360</h1>
          <p className="heroKicker">
            Strategic Capital. Intelligent Investments. Enduring Value.
          </p>
          <p className="heroCopy">
            Investment advisory and capital strategy for entrepreneurs,
            business owners, investors, families, institutions, and corporate
            organizations seeking disciplined long-term growth.
          </p>
          <div className="heroActions">
            <a className="button buttonPrimary" href="#contact">
              Start a Conversation
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button buttonGhost" href="#services">
              Explore Services
            </a>
          </div>
          <dl className="heroProof" aria-label="KOC360 advisory priorities">
            {proofPoints.map((item) => (
              <div key={item.value}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section introSection" aria-labelledby="intro-title">
        <div className="container introGrid" data-reveal>
          <div>
            <p className="eyebrow">Investment Advisory & Capital Strategy</p>
            <h2 id="intro-title">
              Clarity for capital, confidence for decisions.
            </h2>
          </div>
          <div className="introCopy">
            <p>
              At KOC360, wealth is built through disciplined decision-making,
              strategic partnerships, and the ability to recognize opportunities
              where others see uncertainty.
            </p>
            <p>
              Rather than merely identifying investments, KOC360 helps clients
              understand opportunities, evaluate risks, structure transactions,
              and position capital for enduring growth.
            </p>
          </div>
        </div>
      </section>

      <section className="valueBand" aria-label="KOC360 investment philosophy statement">
        <div className="container valueInner">
          <p>We do not pursue transactions.</p>
          <strong>We pursue value.</strong>
        </div>
      </section>

      <section className="section servicesSection" id="services" aria-labelledby="services-title">
        <div className="container servicesLayout">
          <div className="sectionHeader servicesHeader" data-reveal>
            <p className="eyebrow">Advisory Services</p>
            <h2 id="services-title">Practical guidance for capital, transactions, and long-term value.</h2>
            <p>
              KOC360 works with clients when a decision needs clear thinking,
              careful review, and a practical route to execution.
            </p>
            <p className="serviceNote">
              The work often begins with one question: where should capital go,
              and what must be true before it moves?
            </p>
            <div className="servicesVisual">
              <Image
                src="/images/koc360-advisory-services-visual.webp"
                alt="Capital advisory documents, feasibility plans, and financial review materials on a boardroom table"
                width={1600}
                height={900}
                sizes="(min-width: 981px) 34vw, 100vw"
              />
            </div>
          </div>
          <div className="serviceList" aria-label="KOC360 advisory services">
            {serviceGroups.map((group, index) => (
              <article className="serviceRow" key={group.title}>
                <span className="serviceIndex">{String(index + 1).padStart(2, "0")}</span>
                <div className="serviceRowBody">
                  <h3>{group.title}</h3>
                  <p>{group.summary}</p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section philosophySection" id="philosophy" aria-labelledby="philosophy-title">
        <div className="container philosophyGrid">
          <div className="sectionHeader stickyHeader">
            <p className="eyebrow">Our Investment Philosophy</p>
            <h2 id="philosophy-title">Built on patience, governance, and execution.</h2>
            <p>
              Sustainable wealth is created through discipline and strategic
              execution, not speculation.
            </p>
          </div>
          <div className="principleList">
            {philosophy.map((item) => (
              <article className="principle" key={item.title} data-reveal>
                <ShieldCheck size={22} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="approach" aria-labelledby="approach-title">
        <div className="container approachGrid">
          <div className="sectionHeader">
            <p className="eyebrow">Our Approach</p>
            <h2 id="approach-title">A disciplined framework for every engagement.</h2>
          </div>
          <div className="approachList">
            {approach.map((item, index) => (
              <article className="approachItem" key={item.step} data-reveal>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.step}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section marketSection" aria-labelledby="market-title">
        <div className="container">
          <div className="sectionHeader marketHeader">
            <p className="eyebrow">Market Map</p>
            <h2 id="market-title">Focused enough to be useful, broad enough to see patterns.</h2>
            <p>
              KOC360 works across sectors and client profiles where capital,
              governance, assets, and execution need to align.
            </p>
          </div>
          <div className="marketMedia">
            <Image
              src="/images/koc360-real-assets-visual.webp"
              alt="Hospitality investment feasibility plans and real estate advisory materials in a refined lobby setting"
              width={1600}
              height={900}
              sizes="(min-width: 900px) 1120px, 100vw"
            />
          </div>
          <div className="marketGrid">
            <article className="marketPanel" data-reveal>
              <div className="marketPanelHeader">
                <span>Sectors</span>
                <h3>Industries of interest</h3>
              </div>
              <ul className="sectorPillList" aria-label="KOC360 sectors of interest">
                {sectors.map((sector) => (
                  <li key={sector}>{sector}</li>
                ))}
              </ul>
            </article>
            <article className="marketPanel marketPanelDark" data-reveal>
              <div className="marketPanelHeader">
                <span>Clients</span>
                <h3>Who we serve</h3>
              </div>
              <div className="audiencePillGrid" aria-label="KOC360 client profiles">
                {audiences.map((audience) => (
                  <span key={audience}>{audience}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section founderSection" id="founder" aria-labelledby="founder-title">
        <div className="container founderGrid">
          <div className="founderImageWrap" data-reveal>
            <Image
              src="/images/kunle-olabode-founder.jpeg"
              alt="Portrait of Kunle Olabode"
              width={863}
              height={1080}
              sizes="(min-width: 900px) 42vw, 100vw"
            />
          </div>
          <div className="founderCopy">
            <p className="eyebrow">Founder-Led Advisory</p>
            <h2 id="founder-title">Kunle Olabode</h2>
            <p>
              KOC360 combines strategic thinking with practical execution,
              understanding businesses not only as financial assets, but as
              organizations driven by people, leadership, systems, and
              sustainable value creation.
            </p>
            <div className="capabilityGrid">
              <div>
                <LineChart size={21} aria-hidden="true" />
                <span>Investment analysis</span>
              </div>
              <div>
                <Building2 size={21} aria-hidden="true" />
                <span>Business transformation</span>
              </div>
              <div>
                <Handshake size={21} aria-hidden="true" />
                <span>Partnership development</span>
              </div>
              <div>
                <Compass size={21} aria-hidden="true" />
                <span>Corporate strategy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section commitmentSection" aria-labelledby="commitment-title">
        <div className="container commitmentGrid" data-reveal>
          <div>
            <p className="eyebrow">Our Commitment</p>
            <h2 id="commitment-title">Preserve capital. Unlock value. Build resilience.</h2>
          </div>
          <p>
            Whether advising on a business acquisition, evaluating a hotel
            investment, structuring a strategic partnership, or assessing a
            commercial property, KOC360 delivers clarity, confidence, and
            long-term value through disciplined strategy and exceptional
            execution.
          </p>
        </div>
      </section>

      <section className="contactSection" id="contact" aria-labelledby="contact-title">
        <div className="container contactGrid">
          <div className="contactIntro">
            <p className="eyebrow">Private Advisory</p>
            <h2 id="contact-title">Start a confidential capital strategy conversation.</h2>
            <p>
              Share the mandate, opportunity, or portfolio question that needs
              clearer thinking. KOC360 will help frame the decision and the
              path forward.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="regulatorySection" aria-labelledby="regulatory-title">
        <div className="container regulatoryGrid">
          <div>
            <Landmark size={24} aria-hidden="true" />
            <h2 id="regulatory-title">Regulatory Commitment</h2>
          </div>
          <p>
            Kunle Olabode Consulting Limited currently provides investment
            advisory, capital strategy, transaction advisory, and business
            consulting services. KOC360 does not currently undertake regulated
            activities such as discretionary portfolio management, collective
            investment schemes, securities dealing, insurance underwriting,
            insurance brokerage, or fund management except where required
            authorizations have been obtained. Where regulated financial
            services are required, KOC360 collaborates with appropriately
            licensed financial institutions and professional advisers in
            compliance with applicable laws and regulatory requirements.
          </p>
        </div>
      </section>

      <footer className="siteFooter">
        <div className="container footerGrid">
          <div>
            <a className="brand footerBrand" href="#top" aria-label="KOC360 home">
              <BrandLogo className="footerLogo" tone="light" />
            </a>
          </div>
          <div className="footerLinks">
            <a href="#services">Services</a>
            <a href="#philosophy">Philosophy</a>
            <a href="#approach">Approach</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footerEnd">
            <div className="footerSocials">
              <a href="#" aria-label="KOC360 on X" rel="noopener noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </a>
              <a href="#" aria-label="KOC360 on LinkedIn" rel="noopener noreferrer">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
                </svg>
              </a>
            </div>
            <p>© 2026 KOC360. Strategic Capital. Intelligent Investments.</p>
          </div>
        </div>
      </footer>

      <ScrollReveal />
    </main>
  );
}
