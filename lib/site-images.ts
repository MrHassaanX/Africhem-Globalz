import slots from "./site-image-slots.json";
import edits from "./site-image-edits.json";
import positions from "./site-image-positions.json";

export function siteImage(key: string, fallback: string): string {
  const slot = slots.find(item => item.key === key);
  if (!slot) return fallback;
  return (edits as Record<string, string>)[key] ?? slot.image;
}

export function siteImagePosition(key: string): string {
  return (positions as Record<string, string>)[key] ?? (key === "home-hero" ? "51% 56%" : "50% 50%");
}
