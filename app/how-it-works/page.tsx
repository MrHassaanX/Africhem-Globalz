import type { Metadata } from "next";
import Image from "next/image";
import { siteImage, siteImagePosition } from "@/lib/site-images";
import { BuyerJourney } from "@/components/BuyerJourney";
import "./personal-how.css";
export const metadata: Metadata = { title: "How It Works", description: "From product enquiry to sourcing discussion and delivery planning in four clear steps.", alternates: { canonical: "/how-it-works" } };
export default function HowItWorksPage() {
  return (
    <article className="revision-page how-personal">
      <header className="revision-hero wrap how-intro">
        <div className="how-intro-copy">
          <p className="revision-kicker">INTERNATIONAL SOURCING MADE SIMPLE</p>
          <h1>From enquiry to delivery in four steps.</h1>
          <p>Tell us what you need. We review the request, discuss pricing and details, then coordinate next steps once requirements are confirmed.</p>
        </div>
        <Image
          className="how-intro-image"
          src={siteImage("how-it-works-hero", "/operations/harbour-aerial-clean.webp")}
          alt="Aerial view of a harbour with a vessel and quayside warehouses"
          width={1920}
          height={1080}
          sizes="(max-width: 760px) 100vw, (max-width: 1260px) 44vw, 540px"
          style={{ objectPosition: siteImagePosition("how-it-works-hero") }}
        />
      </header>
      <BuyerJourney />
    </article>
  );
}
