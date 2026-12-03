import { siteImage } from "./site-images";

// Optical widths in CSS pixels; retain supplied colors and original proportions.
const partnerDefaults = [
  {
    "id": "kailaa-chemicals",
    "name": "Kailaa Chemicals",
    "src": "/partners/kailaa-chemicals.png",
    "size": 190
  },
  {
    "id": "trade-line",
    "name": "Trade Line",
    "src": "/partners/trade-line.png",
    "size": 110
  },
  {
    "id": "3m-chemicals-group",
    "name": "3M Chemicals Group",
    "src": "/partners/3m-chemicals-group.png",
    "size": 132
  },
  {
    "id": "amaz-international",
    "name": "Amaz International",
    "src": "/partners/amaz-international.png",
    "size": 220
  },
  {
    "id": "energex",
    "name": "Energex",
    "src": "/partners/energex.png",
    "size": 146
  },
  {
    "id": "al-madina",
    "name": "Al Madina Dual Uni FZ LLC",
    "src": "/partners/al-madina.png",
    "size": 220
  },
  {
    "id": "hasco-paints",
    "name": "Hasco Paints",
    "src": "/partners/hasco-paints.png",
    "size": 180
  },
  {
    "id": "nirva-energy",
    "name": "Nirva Energy",
    "src": "/partners/nirva-energy.svg",
    "size": 220
  },
  {
    "id": "doric",
    "name": "Doric",
    "src": "/partners/doric.png",
    "size": 140
  },
  {
    "id": "ric",
    "name": "RIC",
    "src": "/partners/ric.png",
    "size": 150
  }
] as const;

export const partnerLogos = partnerDefaults.map(item => ({
  ...item,
  src: siteImage(`partner-${item.id}`, item.src),
}));

export const partnersHref = "/other-businesses#partners";
