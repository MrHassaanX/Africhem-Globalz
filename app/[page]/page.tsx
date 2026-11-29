import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { company } from "@/lib/site";

const pages = {
  privacy: {
    title: "Privacy Policy",
    intro: "How information is handled when you use this website or make a business enquiry.",
    sections: [
      ["Who this covers", "This policy describes the Africhem Globalz website and enquiries sent to us through it. The legal entity operating the website and its registered address are being confirmed for this draft."],
      ["Information you provide", "A quotation enquiry may include your name, business email, phone number, company, product category, product, quantity, unit, destination and message. The exact fields depend on the enquiry selected. We also receive information you choose to send by email, phone or WhatsApp. Please avoid sending sensitive personal information through these channels."],
      ["How enquiries are handled", "We use the details you provide to assess and respond to your business enquiry and discuss specifications, sourcing and possible commercial terms. When the online form is configured, its server sends the enquiry to our business mailbox through Resend. If online submission is unavailable, the form says so and offers direct contact options."],
      ["Technical information", "The web server and hosting infrastructure may process request information such as IP address, browser details, requested page and time to deliver the site and handle errors. The quotation endpoint checks request origin, size and submission frequency. The rate limit uses an in-memory IP record for about a minute; it is not placed in browser storage."],
      ["Browser storage and choice", "This site currently has no analytics or advertising scripts or cookies in its application code. It stores your consent choice locally on this device. If you accept optional functional storage, it also saves your light or dark theme in local storage and an introductory animation flag in session storage. If you reject, those optional values are not saved; rejecting later removes them. Cookie Settings in the footer lets you change or withdraw your choice. Your browser settings can also clear site data."],
      ["Recipients and other services", "An enabled online enquiry is transmitted to Resend for email delivery and to the configured business mailbox. Direct email, phone, WhatsApp and social links are separate services with their own practices. We do not embed those services on this site. Hosting and email providers may process technical or enquiry information as needed to provide their services."],
      ["Retention and protection", "Browser consent and theme choices remain until changed or cleared; the introduction flag lasts for the browser session. Enquiry email retention, hosting logs, any international transfers and detailed safeguards depend on the configured services and business practices and are being confirmed. No fixed retention period or security guarantee is asserted here."],
      ["Your requests", "You may contact us to ask about, correct or request deletion of information supplied in an enquiry, or to raise a privacy concern. We will assess requests under applicable law and any records we need to retain. Browser storage choices can be changed at any time using Cookie Settings."],
      ["Updates", "We may revise this policy when the website or its information practices change. The version date below identifies this draft."],
    ],
  },
  terms: {
    title: "Website terms & conditions",
    intro: "These terms describe use of the Africhem Globalz website and its product enquiry information.",
    sections: [
      ["Scope", "These terms concern use of the Africhem Globalz website for information and business enquiries. Separate written transaction documents, if agreed, govern a particular supply arrangement."],
      ["Website purpose", "This site provides general information about sourcing services and enables business enquiries. Product descriptions and images are illustrative of enquiry categories and may not show the exact product, grade or shipment offered."],
      ["No offer or confirmed availability", "Website information is not a binding offer, quotation or guarantee of availability, price, specification, origin, delivery date or suitability. Please verify technical and regulatory requirements for your intended use with our team."],
      ["Enquiries and commercial agreements", "Submitting an enquiry does not place an order or create a supply commitment. Product, grade, quantity, documentation, price, payment and delivery details must be discussed and agreed separately in writing. Any agreed transaction documents control that transaction."],
      ["Responsible use", "You may use the site for lawful business enquiries. Do not interfere with its operation, submit misleading requests, or reuse its content in a way that suggests our endorsement."],
      ["External services", "Links to WhatsApp, social platforms or other external sites take you to services we do not operate. Their own terms and privacy practices apply."],
      ["Website content and availability", "Website text, design and images should not be copied or presented as your own without permission, subject to applicable rights and exceptions. We may correct, remove or update content and cannot promise uninterrupted website availability. Please confirm specifications and suitability independently before making a business decision."],
      ["Responsibility", "Website information is provided for general enquiry purposes. Any disclaimer or limitation of liability must be assessed under applicable law and cannot exclude liability that the law does not permit to be excluded."],
      ["Site changes", "We may update website content and these terms. The date below identifies this version. For questions about a specific enquiry or transaction, contact us directly."],
    ],
  },
} as const;
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(pages).map(page => ({ page })); }
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> { const { page } = await params; const data = pages[page as keyof typeof pages]; return data ? { title: data.title, description: data.intro, alternates: { canonical: `/${page}` } } : {}; }
export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params; const data = pages[page as keyof typeof pages]; if (!data) notFound();
  return <article className="revision-page legal-page"><header className="revision-hero wrap"><p className="revision-kicker">WEBSITE INFORMATION</p><h1>{data.title}</h1><p>{data.intro}</p><p className="legal-date">Draft for review · 29 November 2026</p></header><div className="wrap legal-content"><nav className="legal-toc" aria-label="On this page">{data.sections.map(([title], index) => <a key={title} href={`#section-${index + 1}`}>{title}</a>)}</nav>{data.sections.map(([title, value], index) => <section id={`section-${index + 1}`} key={title}><h2>{title}</h2><p>{value}</p></section>)}<section><h2>Contact</h2><p>Questions about this page? Email <a href={`mailto:${company.email}`}>{company.email}</a>.</p></section></div></article>;
}
