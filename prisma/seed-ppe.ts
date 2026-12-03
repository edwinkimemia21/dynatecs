import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// SAFE: only upserts PPE categories + products. Deletes nothing,
// touches no other table. Run with: npm run db:seed:ppe
async function main() {
  console.log("Seeding PPE catalog (upsert-only)...");

  const ppeCategories = [
    { slug: "head-protection", name: "Head Protection", label: "Category 01", description: "Durable helmets, bump caps and accessories for site safety and visibility.", sortOrder: 1 },
    { slug: "eye-face-protection", name: "Eye & Face Protection", label: "Category 02", description: "Protect against impact, splashes, glare and fumes.", sortOrder: 2 },
    { slug: "hand-protection", name: "Hand Protection", label: "Category 03", description: "Cut-resistant, chemical and heat-protective gloves.", sortOrder: 3 },
    { slug: "safety-footwear", name: "Safety Footwear", label: "Category 04", description: "Boots built for electrical safety, slip resistance and comfort.", sortOrder: 4 },
    { slug: "hearing-protection", name: "Hearing Protection", label: "Category 05", description: "Noise control solutions for high-decibel workplaces.", sortOrder: 5 },
    { slug: "respiratory-protection", name: "Respiratory Protection", label: "Category 06", description: "Breathing protection for dust, fumes, chemicals and pathogens.", sortOrder: 6 },
    { slug: "body-high-visibility", name: "Body & High Visibility", label: "Category 07", description: "Coveralls and garments for visibility, weather and chemical protection.", sortOrder: 7 },
    { slug: "fall-protection", name: "Fall Protection & Lifelines", label: "Category 08", description: "Harnesses and lifelines engineered for working safely at height.", sortOrder: 8 },
  ];

  for (const cat of ppeCategories) {
    await prisma.ppeCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, label: cat.label, description: cat.description, sortOrder: cat.sortOrder, isPublished: true },
      create: { ...cat, isPublished: true },
    });
  }
  console.log("Categories upserted:", ppeCategories.length);

  const ppeProducts: Array<{ slug: string; categorySlug: string; name: string; description: string; image: string; badge?: string; sortOrder: number }> = [
    { slug: "full-brim-hard-hat", categorySlug: "head-protection", name: "Full-Brim Hard Hat", description: "ANSI Z89.1 Type I, Class E protection with 6-point suspension and electrical insulation.", image: "/assets/images/ppe/ppe-full-brim-hard-hat.jpg", badge: "EN 397 certified", sortOrder: 1 },
    { slug: "vented-safety-helmet", categorySlug: "head-protection", name: "Vented Safety Helmet", description: "Lightweight ABS shell, side slots for ear muffs and improved airflow.", image: "/assets/images/vented.jpg", badge: "Heat resistant", sortOrder: 2 },
    { slug: "bump-cap-insert", categorySlug: "head-protection", name: "Bump Cap Insert", description: "Low-profile, breathable head protection for confined spaces.", image: "/assets/images/bump.jpg", badge: "Light impact", sortOrder: 3 },
    { slug: "helmet-accessories", categorySlug: "head-protection", name: "Helmet Accessories", description: "Face shield mounts, chin straps and reflective upgrades for safer work zones.", image: "/assets/images/accessories.jpg", badge: "Accessory ready", sortOrder: 4 },
    { slug: "anti-fog-safety-goggles", categorySlug: "eye-face-protection", name: "Anti-Fog Safety Goggles", description: "Indirect venting with UV protection and room for prescription glasses.", image: "/assets/images/ppe/ppe-anti-fog-goggles.jpg", badge: "ANSI Z87.1+", sortOrder: 1 },
    { slug: "polycarbonate-face-shield", categorySlug: "eye-face-protection", name: "Polycarbonate Face Shield", description: "Adjustable headgear with full coverage for grinding and chemical handling.", image: "/assets/images/shield.jpg", badge: "High-impact rating", sortOrder: 2 },
    { slug: "welding-auto-darkening-lens", categorySlug: "eye-face-protection", name: "Welding Auto-Darkening Lens", description: "Shade 9–13 with true color optics and grinding mode.", image: "/assets/images/welding.jpg", badge: "EN 175 / 379", sortOrder: 3 },
    { slug: "blue-light-blocking-glasses", categorySlug: "eye-face-protection", name: "Blue Light Blocking Glasses", description: "Polarized anti-scratch lenses for screen and outdoor work.", image: "/assets/images/ppe/ppe-safety-glasses.jpg", badge: "UV400 protection", sortOrder: 4 },
    { slug: "cut-level-5-gloves", categorySlug: "hand-protection", name: "Cut Level 5 Gloves", description: "HPPE and fiberglass liner with nitrile coating for strong grip.", image: "/assets/images/ppe/ppe-cut-5-gloves.jpg", badge: "EN 388: 4X43C", sortOrder: 1 },
    { slug: "chemical-resistant-gloves", categorySlug: "hand-protection", name: "Chemical Resistant Gloves", description: "Butyl rubber protection for acids, solvents and chemicals.", image: "/assets/images/ppe/ppe-chemical-gloves.jpg", badge: "EN 374-1", sortOrder: 2 },
    { slug: "heat-flame-resistant-gloves", categorySlug: "hand-protection", name: "Heat & Flame Resistant Gloves", description: "Aluminized back and Kevlar stitching for contact heat protection.", image: "/assets/images/ppe/ppe-heat-gloves.jpg", badge: "EN 407 certified", sortOrder: 3 },
    { slug: "electrical-insulating-gloves", categorySlug: "hand-protection", name: "Electrical Insulating Gloves", description: "Class 0/00 gloves tested to 1000V AC with leather protectors.", image: "/assets/images/ppe/ppe-electrical-gloves.jpg", badge: "ASTM D120", sortOrder: 4 },
    { slug: "steel-toe-work-boots", categorySlug: "safety-footwear", name: "Steel Toe Work Boots", description: "Durable leather with oil- and slip-resistant outsole.", image: "/assets/images/ppe/ppe-steel-toe-boots.jpg", sortOrder: 1 },
    { slug: "composite-toe-hiker", categorySlug: "safety-footwear", name: "Composite Toe Hiker", description: "Lightweight, waterproof and puncture-resistant.", image: "/assets/images/ppe/ppe-composite-hiker.jpg", sortOrder: 2 },
    { slug: "dielectric-safety-boots", categorySlug: "safety-footwear", name: "Dielectric Safety Boots", description: "Ideal for electrical environments with a dielectric sole.", image: "/assets/images/ppe/ppe-dielectric-boots.jpg", sortOrder: 3 },
    { slug: "insulated-cold-weather-boots", categorySlug: "safety-footwear", name: "Insulated Cold Weather Boots", description: "Thinsulate lining and deep lug tread for icy conditions.", image: "/assets/images/ppe/ppe-insulated-boots.jpg", sortOrder: 4 },
    { slug: "visitor-shoe-covers", categorySlug: "safety-footwear", name: "Visitor Shoe Covers", description: "Slip-on covers that keep visitor footwear compliant on site in seconds.", image: "/assets/images/ppe/ppe-visitor-shoe-covers.jpg", badge: "Visitors", sortOrder: 5 },
    { slug: "high-nrr-earmuffs", categorySlug: "hearing-protection", name: "High-NRR Earmuffs", description: "NRR 31dB with adjustable band and gel cushions.", image: "/assets/images/earmuff.jpg", sortOrder: 1 },
    { slug: "disposable-earplugs", categorySlug: "hearing-protection", name: "Disposable Earplugs", description: "Polyurethane foam for short-term noise control.", image: "/assets/images/ppe/ppe-disposable-earplugs.jpg", sortOrder: 2 },
    { slug: "electronic-earmuffs", categorySlug: "hearing-protection", name: "Electronic Earmuffs", description: "Ambient listening with compression for loud noises.", image: "/assets/images/electronicmuff.jpg", sortOrder: 3 },
    { slug: "silicone-earplugs", categorySlug: "hearing-protection", name: "Silicone Earplugs", description: "Reusable, soft seal plugs for comfortable noise reduction.", image: "/assets/images/siliconeearplugs.jpg", sortOrder: 4 },
    { slug: "n95-ffp2-masks", categorySlug: "respiratory-protection", name: "N95 / FFP2 Masks", description: "Fluid-resistant with adjustable nose bridge for reliable filtration.", image: "/assets/images/ppe/ppe-n95-masks.jpg", sortOrder: 1 },
    { slug: "half-mask-respirator", categorySlug: "respiratory-protection", name: "Half Mask Respirator", description: "Silicone seal compatible with P100 and chemical cartridges.", image: "/assets/images/ppe/ppe-half-mask.jpg", sortOrder: 2 },
    { slug: "full-face-respirator", categorySlug: "respiratory-protection", name: "Full Face Respirator", description: "Wide-view lens and dual cartridge protection.", image: "/assets/images/full.jpg", sortOrder: 3 },
    { slug: "powered-air-purifying-respirator", categorySlug: "respiratory-protection", name: "Powered Air Purifying Respirator", description: "Battery-powered airflow with HEPA and gas filters.", image: "/assets/images/powerresp.jpg", sortOrder: 4 },
    { slug: "class-3-hi-vis-vest", categorySlug: "body-high-visibility", name: "Class 3 Hi-Vis Vest", description: "ANSI/ISEA 107 compliant with reflective tape and radio clip.", image: "/assets/images/ppe/ppe-hi-vis-vest.jpg", sortOrder: 1 },
    { slug: "flame-resistant-coverall", categorySlug: "body-high-visibility", name: "Flame Resistant Coverall", description: "CAT 2 coverall with ATPV rating and arc flash protection.", image: "/assets/images/ppe/ppe-fr-coverall.jpg", sortOrder: 2 },
    { slug: "chemical-splash-suit", categorySlug: "body-high-visibility", name: "Chemical Splash Suit", description: "Type 3/4 suit with sealed seams for chemical handling.", image: "/assets/images/ppe/ppe-chemical-splash-suit.jpg", sortOrder: 3 },
    { slug: "waterproof-rain-gear", categorySlug: "body-high-visibility", name: "Waterproof Rain Gear", description: "Breathable, PVC-free hi-vis rain protection for outdoor worksites.", image: "/assets/images/ppe/ppe-rain-gear.jpg", sortOrder: 4 },
    { slug: "full-body-harness", categorySlug: "fall-protection", name: "Full Body Harness", description: "Dorsal D-ring, adjustable chest straps and secure buckles.", image: "/assets/images/ppe/ppe-full-body-harness.jpg", sortOrder: 1 },
    { slug: "shock-absorbing-lanyard", categorySlug: "fall-protection", name: "Shock Absorbing Lanyard", description: "6ft lanyard with energy absorber and locking snap hooks.", image: "/assets/images/lanyard.jpg", sortOrder: 2 },
    { slug: "self-retracting-lifeline", categorySlug: "fall-protection", name: "Self-Retracting Lifeline", description: "Compact SRL with 20ft working length and lightweight housing.", image: "/assets/images/lifeline.jpg", sortOrder: 3 },
    { slug: "vertical-lifeline-rope-grab", categorySlug: "fall-protection", name: "Vertical Lifeline / Rope Grab System", description: "Durable rope grab with harness-ready vertical lifeline for secure climbs.", image: "/assets/images/ppe/ppe-vertical-lifeline.jpg", sortOrder: 4 },
    { slug: "pole-climbing-spikes", categorySlug: "fall-protection", name: "Pole Climbing Spikes", description: "Forged steel pole climbers with adjustable straps for safe pole ascent.", image: "/assets/images/ppe/ppe-pole-climbers.jpg", badge: "Forged steel", sortOrder: 5 },
  ];

  for (const p of ppeProducts) {
    const cat = await prisma.ppeCategory.findUnique({ where: { slug: p.categorySlug } });
    if (!cat) throw new Error(`Missing category: ${p.categorySlug}`);
    await prisma.ppeProduct.upsert({
      where: { slug: p.slug },
      update: { name: p.name, description: p.description, image: p.image, badge: p.badge ?? null, sortOrder: p.sortOrder, isPublished: true, categoryId: cat.id },
      create: { slug: p.slug, name: p.name, description: p.description, image: p.image, badge: p.badge ?? null, sortOrder: p.sortOrder, isPublished: true, categoryId: cat.id },
    });
  }
  console.log("Products upserted:", ppeProducts.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
