import type { Metadata } from "next";
import Image from "next/image";
import { GlobalReachGlobe } from "@/components/global-reach/GlobalReachGlobe";
import { QuoteLink } from "@/components/QuoteLink";
import { clientContent } from "@/lib/content/company";
import { networkLocations } from "@/lib/globe/locations";
import "./reach.css";

export const metadata: Metadata = {
  title: "Global Reach",
  description: clientContent.network.overview,
  alternates: { canonical: "/global-reach" },
};

const markets: Record<(typeof networkLocations)[number]["name"], [flag: string, description: string]> = {
  India: ["in", "Business relationships in India."],
  Kenya: ["ke", "East Africa business relationships, sourcing opportunities and trade connections."],
  Uganda: ["ug", "Agricultural sourcing opportunities and business development relationships."],
  UAE: ["ae", "Our principals are based in the UAE."],
  Kuwait: ["kw", "Our principals are based in Kuwait."],
  Egypt: ["eg", "Egypt is the primary base of Africhem Globalz."],
  "United Kingdom": ["gb", "Commercial discussions and market engagement across the UK and Europe."],
};

const tradeSupport = [
  ["Sourcing and introductions", "We discuss sourcing and product specifications and help connect buyers with relevant suppliers and business contacts."],
  ["Market development", "Local insights and regional relationships inform trade discussions and help identify opportunities for collaboration."],
  ["Export coordination", "We discuss documentation, logistics and delivery needs for each enquiry."],
] as const;

const relationshipGroups = [
  { relationship: "Primary base", title: "Primary base" },
  { relationship: "Principals", title: "Our principals" },
  { relationship: "Business relationships", title: "Wider business relationships" },
] as const;

export default function GlobalReachPage() {
  return (
    <article className="reach-page">
      <GlobalReachGlobe />

      <section className="reach-markets" id="reach-partners" aria-labelledby="reach-partners-title">
        <div className="wrap reach-section">
          <header className="reach-section-heading">
            <h2 id="reach-partners-title">Our base, principals & relationships</h2>
            <p>{clientContent.network.overview}</p>
          </header>
          {relationshipGroups.map(({ relationship, title }, index) => (
            <section className="reach-relationship-group" key={relationship} aria-labelledby={`reach-group-${index}`}>
              <div className="reach-group-heading">
                <h3 id={`reach-group-${index}`}>{title}</h3>
              </div>
              <ul className="reach-country-list" data-relationship={relationship}>
                {networkLocations.filter((location) => location.relationship === relationship).map(({ name, primary }) => {
                  const [flag, description] = markets[name];
                  return (
                    <li key={name} data-primary={primary || undefined}>
                      <Image src={`/flags/${flag}.svg`} alt="" width={40} height={30} unoptimized />
                      <div>
                        <h4>{name}</h4>
                        <p>{description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          <div className="reach-destination">
            <p>Working with a destination outside these markets? Ask us what’s possible.</p>
            <QuoteLink label="Check My Destination" />
          </div>
        </div>
      </section>

      <section className="wrap reach-section" aria-labelledby="reach-support-title">
        <header className="reach-section-heading">
          <h2 id="reach-support-title">How our network helps</h2>
          <p>Speak directly with our team about sourcing, documentation or a new market. Partner responsibilities and available services are confirmed for each enquiry.</p>
        </header>
        <ul className="reach-support-grid">
          {tradeSupport.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="reach-contact" aria-labelledby="reach-contact-title">
        <div className="wrap reach-section reach-contact-layout">
          <div>
            <h2 id="reach-contact-title">Looking at a new market?</h2>
            <p>Tell us what you’re sourcing or which trade opportunity you’re exploring.</p>
            <address>
              <a href="mailto:sales@africhem-globalz.com">sales@africhem-globalz.com</a>
              <a href="tel:+916362830638">+91 63628 30638</a>
            </address>
          </div>
          <QuoteLink label="Discuss Your Requirement" />
        </div>
      </section>
    </article>
  );
}
