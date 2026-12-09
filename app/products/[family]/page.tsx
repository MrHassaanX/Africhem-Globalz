import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteLink, quoteHref } from "@/components/QuoteLink";
import { chemicalProducts } from "@/lib/chemical-catalogue";
import { siteImagePosition } from "@/lib/site-images";
import { getProductCategory, productCategorySlugs } from "../catalogue";
import { productPresentations } from "../product-presentations";
import "../personal-products.css";

type FamilyPageProps = { params: Promise<{ family: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return productCategorySlugs.map(family => ({ family }));
}

export async function generateMetadata({ params }: FamilyPageProps): Promise<Metadata> {
  const { family } = await params;
  const category = getProductCategory(family);
  return category ? {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/products/${family}` },
  } : {};
}

export default async function FamilyPage({ params }: FamilyPageProps) {
  const { family } = await params;
  const category = getProductCategory(family);
  if (!category) notFound();

  const details = chemicalProducts.filter(product =>
    family === "thinners-and-white-spirit"
      ? product.family === "solvents" && ["white-spirit", "thinner"].includes(product.slug)
      : product.family === family,
  );
  const customSourcing = family === "custom-sourcing";
  const imageFreeProducts = family === "solvents" || family === "thinners-and-white-spirit";

  const products = category.products.map(name => ({
    name,
    detail: details.find(product => product.name === name || (name === "Thinners" && product.slug === "thinner")),
  }));
  const additionalDetails = details.filter(detail => !products.some(product => product.detail === detail));

  return (
    <article className="product-category">
      <header className="category-intro wrap">
        <div>
          <Link className="category-back" href="/products"><span aria-hidden="true">←</span> All products</Link>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
          <QuoteLink category={category.quoteCategory} />
        </div>
        <div className="category-hero-image">
          <Image src={category.image} alt="" fill sizes="(max-width: 767px) 92vw, (max-width: 1440px) 40vw, 540px" style={{ objectPosition: siteImagePosition(`category-${family}`) }} />
        </div>
      </header>

      <div className="products-process-band">
        <section className="category-inventory wrap" aria-labelledby="category-products">
          <h2 id="category-products">
            {products.length ? "Products in this category" : customSourcing ? "Can't find your product?" : "Share your requirements"}
          </h2>
          {products.length ? (
            <ul className={`product-item-grid${imageFreeProducts ? " product-item-grid--solvents" : ""}`} role="list">
              {products.map(({ name, detail }, index) => {
                const presentation = productPresentations[name];
                const displayName = presentation?.displayName ?? name;
                return <li key={name} id={`product-${index + 1}`} className="product-item-card">
                  {imageFreeProducts ? <div className="product-item-topline"><span className="product-item-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="product-item-kind">{category.name}</span></div> : <div className="product-item-image">
                    <Image src={presentation?.image ?? category.image} alt="" fill sizes="(max-width: 599px) 92vw, (max-width: 999px) 45vw, 400px" style={{ objectPosition: presentation?.position ?? "50% 50%" }} />
                  </div>}
                  <div className="product-item-copy">
                    {!imageFreeProducts && <span className="product-item-kind">{category.name}</span>}
                    <h3>{displayName}</h3>
                    <p>{presentation?.description ?? `Discuss specifications and sourcing options for ${name}.`}</p>
                    <Link className="product-item-action" href={detail ? `/products/${detail.family}/${detail.slug}` : quoteHref(category.quoteCategory, name)}>{detail ? "View product" : "Enquire about product"}<span aria-hidden="true">↗</span></Link>
                  </div>
                </li>;
              })}
            </ul>
          ) : (
            <p>{customSourcing
              ? "Share your product specifications and destination. Our sourcing team will help guide you through the information needed to discuss options."
              : "Share the material, grade and quantity you need. Our team can review the enquiry and clarify information for a specific quotation."}</p>
          )}

          {details.length > 0 && (
            <div className="product-detail-links">
              <h3>{additionalDetails.length ? "More product details" : "Specifications and availability"}</h3>
              {family === "solvents" && (
                <p>Share the application, quantity and destination to discuss grades, availability and product-specific documents such as COAs, TDSs and SDSs.</p>
              )}
              {additionalDetails.length > 0 && (
                <ul role="list">
                  {additionalDetails.map(product => (
                    <li key={product.slug}><Link href={`/products/${product.family}/${product.slug}`}>{product.name}</Link></li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
