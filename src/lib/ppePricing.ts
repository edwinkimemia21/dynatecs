export const PRICE_MAP: Record<string, number> = {
  "full-brim-hard-hat": 2850,
  "vented-safety-helmet": 2450,
  "bump-cap-insert": 850,
  "helmet-accessories": 450,
  "anti-fog-safety-goggles": 1250,
  "polycarbonate-face-shield": 1850,
  "welding-auto-darkening-lens": 4500,
  "blue-light-blocking-glasses": 800,
  "cut-level-5-gloves": 950,
  "chemical-resistant-gloves": 1800,
  "heat-flame-resistant-gloves": 2200,
  "electrical-insulating-gloves": 3500,
  "steel-toe-work-boots": 8900,
  "composite-toe-hiker": 13500,
  "dielectric-safety-boots": 11200,
  "insulated-cold-weather-boots": 10500,
  "high-nrr-earmuffs": 2400,
  "disposable-earplugs": 150,
  "electronic-earmuffs": 4200,
  "silicone-earplugs": 350,
  "n95-ffp2-masks": 250,
  "half-mask-respirator": 2850,
  "full-face-respirator": 5500,
  "powered-air-purifying-respirator": 18500,
  "class-3-hi-vis-vest": 850,
  "flame-resistant-coverall": 6200,
  "chemical-splash-suit": 4800,
  "waterproof-rain-gear": 3200,
  "full-body-harness": 8500,
  "shock-absorbing-lanyard": 4200,
  "self-retracting-lifeline": 9800,
  "vertical-lifeline-rope-grab": 6500,
  "visitor-shoe-covers": 1350,
  "pole-climbing-spikes": 6800,
};

export function getPrice(slug: string) {
  if (PRICE_MAP[slug]) return PRICE_MAP[slug];
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 10000;
  return 1200 + (h % 8000);
}

export function formatKES(n: number) {
  return `KES ${n.toLocaleString("en-KE")}`;
}
