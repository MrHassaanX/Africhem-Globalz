import Image from "next/image";
import Link from "next/link";
import { chemicalFamilies } from "@/lib/chemical-catalogue";
import { siteImagePosition } from "@/lib/site-images";
import { productCategories } from "@/app/products/catalogue";

export function ChemicalCarousel({ label = "Chemical families" }: { label?: string }) {
  const thinners = productCategories.find(category => category.slug === "thinners-and-white-spirit");
  const homeFamilies = chemicalFamilies.map(family => family.slug === "specialty-chemicals" && thinners ? thinners : family);
  return (
    <ul className="category-grid" aria-label={label}>
      {homeFamilies.map(family => (
        <li key={family.slug}>
          <Link className={`category-grid-card${family.slug === "custom-sourcing" ? " category-grid-card--text" : ""}`} href={`/products/${family.slug}`}>
            {family.slug !== "custom-sourcing" && <div className="category-grid-art">
              <Image src={family.image} alt="" fill sizes="(max-width: 599px) 92vw, (max-width: 999px) 45vw, (max-width: 1440px) 30vw, 420px" style={{ objectPosition: siteImagePosition(`category-${family.slug}`) }} />
            </div>}
            <div className="category-grid-content">
              <h3>{family.name}</h3>
              <p className="category-grid-description">{family.description}</p>
              <span className="category-grid-link" aria-hidden="true">Explore category <span>→</span></span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
