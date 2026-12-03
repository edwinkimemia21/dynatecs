import { PrismaClient, PostStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Dynatec database...");

  // Clean existing (order matters due to FK)
  await prisma.auditLog.deleteMany();
  await prisma.quote.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPostTag.deleteMany();
  await prisma.blogTag.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.ppeProduct.deleteMany();
  await prisma.ppeCategory.deleteMany();
  await prisma.project.deleteMany();
  await prisma.serviceIndustry.deleteMany();
  await prisma.industry.deleteMany();
  await prisma.service.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();
  await prisma.setting.deleteMany();

  // --- Admin User ---
  const passwordHash = await bcrypt.hash("Dynatec@2026!", 10);
  const admin = await prisma.user.create({
    data: {
      name: "Dynatec Admin",
      email: "admin@dynatecltd.com",
      passwordHash,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });
  console.log("Admin user:", admin.email);

  // --- Services (6) ---
  const servicesData = [
    {
      slug: "mechanical-engineering",
      title: "Mechanical Engineering",
      summary: "End-to-end mechanical engineering services for process plants, fabrication shops and industrial equipment installations.",
      body: `Dynatec Industrial Solutions Ltd delivers turnkey mechanical engineering services that help manufacturing, food processing, energy and mining facilities stay productive, safe and on schedule.\n\n## Capabilities\n- Industrial installation (heavy machinery, conveyors, storage systems)\n- Piping & fabrication (process/utility piping, pressure vessels, welding)\n- Plant maintenance (inspections, breakdown repair, bearing/seal/gear replacements)\n- Machine refurbishment & upgrades (condition assessment, overhaul, retrofits)\n- Engineering design & project delivery (2D/3D drawings, load analysis, procurement)`,
      icon: "wrench",
      heroImage: "/assets/images/engineers.png",
      sortOrder: 1,
      seoTitle: "Mechanical Engineering Services in Kenya | Dynatec Industrial Solutions",
      seoDesc: "Dynatec Industrial Solutions Ltd delivers mechanical engineering services in Kenya including industrial installation, plant maintenance, piping systems and machine refurbishment.",
    },
    {
      slug: "electrical-engineering",
      title: "Electrical Engineering",
      summary: "Certified electrical engineering for power distribution, motor control and energy efficiency in industrial facilities.",
      body: `We provide industrial electrical engineering solutions designed to improve operational efficiency, electrical safety, reliability, and energy performance.\n\n- Medium and low-voltage power systems\n- Control panels, PLC and SCADA integration\n- Backup power, generators & ATS systems\n- Energy audits and sustainable electrical solutions\n- Industrial electrical installations, power distribution, generator installation, troubleshooting, control panels, lighting systems.`,
      icon: "zap",
      heroImage: "/assets/images/electrical.jpg",
      sortOrder: 2,
      seoTitle: "Electrical Engineering Services in Kenya | Dynatec Industrial Solutions",
      seoDesc: "Certified electrical engineering for power distribution, motor control and energy efficiency in industrial facilities across Kenya.",
    },
    {
      slug: "industrial-maintenance",
      title: "Industrial Maintenance",
      summary: "Reliability-focused maintenance programs designed to minimize downtime and extend the life of critical assets.",
      body: `Our maintenance programs help organizations reduce downtime, increase equipment lifespan, improve productivity, and lower operational costs. Preventive, predictive & corrective maintenance including plant shutdown maintenance, equipment inspection, facility maintenance, asset management and maintenance audits.`,
      icon: "settings",
      heroImage: "/assets/images/factory.jpg",
      sortOrder: 3,
    },
    {
      slug: "cctv-installation",
      title: "CCTV & Security Systems",
      summary: "Advanced surveillance and access control solutions for industrial sites, commercial facilities and security-critical areas.",
      body: `We design, supply and install professional CCTV and surveillance systems for homes, businesses and industrial sites.\n\n- Site survey & system design\n- High-definition IP cameras, night vision & thermal cameras, NVR\n- Remote monitoring & mobile access\n- Cabling & power solutions\n- Access control integration and ongoing service/monitoring support.`,
      icon: "video",
      heroImage: "/assets/images/cctv.jpg",
      sortOrder: 4,
    },
    {
      slug: "safety-solutions",
      title: "PPE Supply",
      summary: "High-quality personal protective equipment for workers in construction, manufacturing, and industrial environments.",
      body: `We supply high-quality personal protective equipment and workplace safety solutions that help organizations maintain compliance and protect workers. Safety helmets, gloves, boots, respirators, hearing protection, high-visibility apparel, and fall arrest systems. Also safety solutions including fall protection, respiratory protection, body & high visibility, hearing protection etc.`,
      icon: "shield",
      heroImage: "/assets/images/stocking.png",
      sortOrder: 5,
    },
    {
      slug: "project-management",
      title: "Project Management",
      summary: "End-to-end project management for industrial installations, upgrades and turnkey facility projects.",
      body: `Dynatec manages engineering projects from concept and planning through procurement, implementation, testing, commissioning, and maintenance. Planning, scheduling, budget control, procurement, health/safety/quality management, coordination of multidisciplinary teams, turnkey solutions, supervision and technical consultancy.`,
      icon: "clipboard",
      heroImage: "/assets/images/project.jpg",
      sortOrder: 6,
    },
  ];

  for (const s of servicesData) {
    await prisma.service.create({ data: s });
  }
  console.log("Services seeded:", servicesData.length);

  // --- Industries (8) ---
  const industriesData = [
    { slug: "manufacturing", name: "Manufacturing", description: "Plant operations, machinery support and process optimization.", image: "/assets/images/fact.jpg", sortOrder: 1 },
    { slug: "construction", name: "Construction", description: "Site installations, electrical systems and safety solutions.", image: "/assets/images/factory.jpg", sortOrder: 2 },
    { slug: "energy-utilities", name: "Energy & Utilities", description: "Power systems, backup generators and distribution networks.", image: "/assets/images/power.jpg", sortOrder: 3 },
    { slug: "mining", name: "Mining", description: "Heavy machinery maintenance and safety systems for mining sites.", image: "/assets/images/skill.jpg", sortOrder: 4 },
    { slug: "logistics-warehousing", name: "Logistics & Warehousing", description: "Improving operational efficiency in warehouses and logistics centers.", image: "/assets/images/house.jpg", sortOrder: 5 },
    { slug: "healthcare-commercial", name: "Healthcare & Commercial", description: "Engineering support for hospitals, commercial properties and office complexes.", image: "/assets/images/hospital.jpg", sortOrder: 6 },
    { slug: "oil-gas", name: "Oil & Gas", description: "Engineering support for oil & gas installations and safety compliance.", image: "/assets/images/power.jpg", sortOrder: 7 },
    { slug: "government", name: "Government Institutions", description: "Infrastructure development and public works engineering.", image: "/assets/images/fact.jpg", sortOrder: 8 },
  ];

  for (const ind of industriesData) await prisma.industry.create({ data: ind });
  console.log("Industries seeded:", industriesData.length);

  // Link services to industries (many-to-many sample)
  const allServices = await prisma.service.findMany();
  const allIndustries = await prisma.industry.findMany();
  // Link manufacturing to mechanical/electrical/maintenance
  const linkPairs: [string, string][] = [
    ["mechanical-engineering", "manufacturing"],
    ["mechanical-engineering", "construction"],
    ["mechanical-engineering", "mining"],
    ["electrical-engineering", "manufacturing"],
    ["electrical-engineering", "energy-utilities"],
    ["electrical-engineering", "healthcare-commercial"],
    ["industrial-maintenance", "manufacturing"],
    ["industrial-maintenance", "mining"],
    ["industrial-maintenance", "energy-utilities"],
    ["cctv-installation", "logistics-warehousing"],
    ["cctv-installation", "government"],
    ["safety-solutions", "construction"],
    ["safety-solutions", "manufacturing"],
    ["safety-solutions", "mining"],
    ["project-management", "manufacturing"],
    ["project-management", "construction"],
    ["project-management", "government"],
  ];
  for (const [svcSlug, indSlug] of linkPairs) {
    const svc = allServices.find((s) => s.slug === svcSlug);
    const ind = allIndustries.find((i) => i.slug === indSlug);
    if (svc && ind) await prisma.serviceIndustry.create({ data: { serviceId: svc.id, industryId: ind.id } });
  }

  // --- PPE Categories (8) + Products (32) ---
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

  const createdCats: Record<string, string> = {};
  for (const cat of ppeCategories) {
    const created = await prisma.ppeCategory.create({ data: cat });
    createdCats[cat.slug] = created.id;
  }

  const ppeProducts: Array<{ slug: string; categorySlug: string; name: string; description: string; image: string; badge?: string; sortOrder: number }> = [
    // Head Protection (4)
    { slug: "full-brim-hard-hat", categorySlug: "head-protection", name: "Full-Brim Hard Hat", description: "ANSI Z89.1 Type I, Class E protection with 6-point suspension and electrical insulation.", image: "/assets/images/ppe/ppe-full-brim-hard-hat.jpg", badge: "EN 397 certified", sortOrder: 1 },
    { slug: "vented-safety-helmet", categorySlug: "head-protection", name: "Vented Safety Helmet", description: "Lightweight ABS shell, side slots for ear muffs and improved airflow.", image: "/assets/images/vented.jpg", badge: "Heat resistant", sortOrder: 2 },
    { slug: "bump-cap-insert", categorySlug: "head-protection", name: "Bump Cap Insert", description: "Low-profile, breathable head protection for confined spaces.", image: "/assets/images/bump.jpg", badge: "Light impact", sortOrder: 3 },
    { slug: "helmet-accessories", categorySlug: "head-protection", name: "Helmet Accessories", description: "Face shield mounts, chin straps and reflective upgrades for safer work zones.", image: "/assets/images/accessories.jpg", badge: "Accessory ready", sortOrder: 4 },
    // Eye & Face (4)
    { slug: "anti-fog-safety-goggles", categorySlug: "eye-face-protection", name: "Anti-Fog Safety Goggles", description: "Indirect venting with UV protection and room for prescription glasses.", image: "/assets/images/ppe/ppe-anti-fog-goggles.jpg", badge: "ANSI Z87.1+", sortOrder: 1 },
    { slug: "polycarbonate-face-shield", categorySlug: "eye-face-protection", name: "Polycarbonate Face Shield", description: "Adjustable headgear with full coverage for grinding and chemical handling.", image: "/assets/images/shield.jpg", badge: "High-impact rating", sortOrder: 2 },
    { slug: "welding-auto-darkening-lens", categorySlug: "eye-face-protection", name: "Welding Auto-Darkening Lens", description: "Shade 9–13 with true color optics and grinding mode.", image: "/assets/images/welding.jpg", badge: "EN 175 / 379", sortOrder: 3 },
    { slug: "blue-light-blocking-glasses", categorySlug: "eye-face-protection", name: "Blue Light Blocking Glasses", description: "Polarized anti-scratch lenses for screen and outdoor work.", image: "/assets/images/ppe/ppe-safety-glasses.jpg", badge: "UV400 protection", sortOrder: 4 },
    // Hand Protection (4)
    { slug: "cut-level-5-gloves", categorySlug: "hand-protection", name: "Cut Level 5 Gloves", description: "HPPE and fiberglass liner with nitrile coating for strong grip.", image: "/assets/images/ppe/ppe-cut-5-gloves.jpg", badge: "EN 388: 4X43C", sortOrder: 1 },
    { slug: "chemical-resistant-gloves", categorySlug: "hand-protection", name: "Chemical Resistant Gloves", description: "Butyl rubber protection for acids, solvents and chemicals.", image: "/assets/images/ppe/ppe-chemical-gloves.jpg", badge: "EN 374-1", sortOrder: 2 },
    { slug: "heat-flame-resistant-gloves", categorySlug: "hand-protection", name: "Heat & Flame Resistant Gloves", description: "Aluminized back and Kevlar stitching for contact heat protection.", image: "/assets/images/ppe/ppe-heat-gloves.jpg", badge: "EN 407 certified", sortOrder: 3 },
    { slug: "electrical-insulating-gloves", categorySlug: "hand-protection", name: "Electrical Insulating Gloves", description: "Class 0/00 gloves tested to 1000V AC with leather protectors.", image: "/assets/images/ppe/ppe-electrical-gloves.jpg", badge: "ASTM D120", sortOrder: 4 },
    // Safety Footwear (4)
    { slug: "steel-toe-work-boots", categorySlug: "safety-footwear", name: "Steel Toe Work Boots", description: "Durable leather with oil- and slip-resistant outsole.", image: "/assets/images/ppe/ppe-steel-toe-boots.jpg", sortOrder: 1 },
    { slug: "composite-toe-hiker", categorySlug: "safety-footwear", name: "Composite Toe Hiker", description: "Lightweight, waterproof and puncture-resistant.", image: "/assets/images/ppe/ppe-composite-hiker.jpg", sortOrder: 2 },
    { slug: "dielectric-safety-boots", categorySlug: "safety-footwear", name: "Dielectric Safety Boots", description: "Ideal for electrical environments with a dielectric sole.", image: "/assets/images/ppe/ppe-dielectric-boots.jpg", sortOrder: 3 },
    { slug: "insulated-cold-weather-boots", categorySlug: "safety-footwear", name: "Insulated Cold Weather Boots", description: "Thinsulate lining and deep lug tread for icy conditions.", image: "/assets/images/ppe/ppe-insulated-boots.jpg", sortOrder: 4 },
    { slug: "visitor-shoe-covers", categorySlug: "safety-footwear", name: "Visitor Shoe Covers", description: "Slip-on covers that keep visitor footwear compliant on site in seconds.", image: "/assets/images/ppe/ppe-visitor-shoe-covers.jpg", badge: "Visitors", sortOrder: 5 },
    // Hearing Protection (4)
    { slug: "high-nrr-earmuffs", categorySlug: "hearing-protection", name: "High-NRR Earmuffs", description: "NRR 31dB with adjustable band and gel cushions.", image: "/assets/images/earmuff.jpg", sortOrder: 1 },
    { slug: "disposable-earplugs", categorySlug: "hearing-protection", name: "Disposable Earplugs", description: "Polyurethane foam for short-term noise control.", image: "/assets/images/ppe/ppe-disposable-earplugs.jpg", sortOrder: 2 },
    { slug: "electronic-earmuffs", categorySlug: "hearing-protection", name: "Electronic Earmuffs", description: "Ambient listening with compression for loud noises.", image: "/assets/images/electronicmuff.jpg", sortOrder: 3 },
    { slug: "silicone-earplugs", categorySlug: "hearing-protection", name: "Silicone Earplugs", description: "Reusable, soft seal plugs for comfortable noise reduction.", image: "/assets/images/siliconeearplugs.jpg", sortOrder: 4 },
    // Respiratory (4)
    { slug: "n95-ffp2-masks", categorySlug: "respiratory-protection", name: "N95 / FFP2 Masks", description: "Fluid-resistant with adjustable nose bridge for reliable filtration.", image: "/assets/images/ppe/ppe-n95-masks.jpg", sortOrder: 1 },
    { slug: "half-mask-respirator", categorySlug: "respiratory-protection", name: "Half Mask Respirator", description: "Silicone seal compatible with P100 and chemical cartridges.", image: "/assets/images/ppe/ppe-half-mask.jpg", sortOrder: 2 },
    { slug: "full-face-respirator", categorySlug: "respiratory-protection", name: "Full Face Respirator", description: "Wide-view lens and dual cartridge protection.", image: "/assets/images/full.jpg", sortOrder: 3 },
    { slug: "powered-air-purifying-respirator", categorySlug: "respiratory-protection", name: "Powered Air Purifying Respirator", description: "Battery-powered airflow with HEPA and gas filters.", image: "/assets/images/powerresp.jpg", sortOrder: 4 },
    // Body & High Visibility (4)
    { slug: "class-3-hi-vis-vest", categorySlug: "body-high-visibility", name: "Class 3 Hi-Vis Vest", description: "ANSI/ISEA 107 compliant with reflective tape and radio clip.", image: "/assets/images/ppe/ppe-hi-vis-vest.jpg", sortOrder: 1 },
    { slug: "flame-resistant-coverall", categorySlug: "body-high-visibility", name: "Flame Resistant Coverall", description: "CAT 2 coverall with ATPV rating and arc flash protection.", image: "/assets/images/ppe/ppe-fr-coverall.jpg", sortOrder: 2 },
    { slug: "chemical-splash-suit", categorySlug: "body-high-visibility", name: "Chemical Splash Suit", description: "Type 3/4 suit with sealed seams for chemical handling.", image: "/assets/images/ppe/ppe-chemical-splash-suit.jpg", sortOrder: 3 },
    { slug: "waterproof-rain-gear", categorySlug: "body-high-visibility", name: "Waterproof Rain Gear", description: "Breathable, PVC-free hi-vis rain protection for outdoor worksites.", image: "/assets/images/ppe/ppe-rain-gear.jpg", sortOrder: 4 },
    // Fall Protection (4)
    { slug: "full-body-harness", categorySlug: "fall-protection", name: "Full Body Harness", description: "Dorsal D-ring, adjustable chest straps and secure buckles.", image: "/assets/images/ppe/ppe-full-body-harness.jpg", sortOrder: 1 },
    { slug: "shock-absorbing-lanyard", categorySlug: "fall-protection", name: "Shock Absorbing Lanyard", description: "6ft lanyard with energy absorber and locking snap hooks.", image: "/assets/images/lanyard.jpg", sortOrder: 2 },
    { slug: "self-retracting-lifeline", categorySlug: "fall-protection", name: "Self-Retracting Lifeline", description: "Compact SRL with 20ft working length and lightweight housing.", image: "/assets/images/lifeline.jpg", sortOrder: 3 },
    { slug: "vertical-lifeline-rope-grab", categorySlug: "fall-protection", name: "Vertical Lifeline / Rope Grab System", description: "Durable rope grab with harness-ready vertical lifeline for secure climbs.", image: "/assets/images/ppe/ppe-vertical-lifeline.jpg", sortOrder: 4 },
    { slug: "pole-climbing-spikes", categorySlug: "fall-protection", name: "Pole Climbing Spikes", description: "Forged steel pole climbers with adjustable straps for safe pole ascent.", image: "/assets/images/ppe/ppe-pole-climbers.jpg", badge: "Forged steel", sortOrder: 5 },
  ];

  for (const p of ppeProducts) {
    await prisma.ppeProduct.create({
      data: {
        slug: p.slug,
        categoryId: createdCats[p.categorySlug],
        name: p.name,
        description: p.description,
        image: p.image,
        badge: (p as any).badge || null,
        sortOrder: p.sortOrder,
      },
    });
  }
  console.log("PPE products seeded:", ppeProducts.length);

  // --- Projects (6) ---
  const serviceMap = Object.fromEntries(allServices.map((s) => [s.slug, s.id]));
  const projectsData = [
    {
      slug: "manufacturing-plant-upgrade",
      title: "Manufacturing Plant Upgrade",
      summary: "Installed new machinery, optimized production systems and improved operational efficiency.",
      body: "We upgraded a manufacturing plant with new machinery, optimized process flow, and improved operational efficiency. Machine installation, production line optimization, electrical upgrades, preventive maintenance planning.",
      serviceId: serviceMap["mechanical-engineering"],
      image: "/assets/images/industry.jpg",
      location: "Nairobi, Kenya",
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "power-system-installation",
      title: "Power System Installation",
      summary: "Delivered backup generator systems, distribution networks and commissioning support.",
      body: "Complete industrial power installation including backup generators, distribution systems, and commissioning. Generator setup, power distribution, panel configuration, system commissioning.",
      serviceId: serviceMap["electrical-engineering"],
      image: "/assets/images/electrical.jpg",
      location: "Thika, Kenya",
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "industrial-maintenance-mining",
      title: "Industrial Maintenance (Mining)",
      summary: "Ongoing preventive and corrective maintenance for a large mining operation, boosting uptime and reliability.",
      body: "Ongoing preventive and corrective maintenance for a large mining operation. Heavy machinery servicing, condition inspections, preventive programs, emergency repairs.",
      serviceId: serviceMap["industrial-maintenance"],
      image: "/assets/images/fact.jpg",
      location: "Kwale, Kenya",
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "electrical-infrastructure",
      title: "Electrical Infrastructure",
      summary: "Electrical installation for a commercial facility, including wiring, lighting, power distribution and safety systems.",
      body: "Electrical installation for a commercial facility. Wiring and installation, lighting systems, distribution design, control systems integration.",
      serviceId: serviceMap["electrical-engineering"],
      image: "/assets/images/elect.jpg",
      location: "Ruiru, Kenya",
      isFeatured: false,
      isPublished: true,
    },
    {
      slug: "safety-ppe-rollout",
      title: "Safety & PPE Rollout",
      summary: "Implemented workplace safety systems, PPE supply and hazard controls for industrial teams.",
      body: "Delivery of workplace safety systems and PPE supply to improve protection, compliance and employee readiness. PPE distribution, safety training, hazard assessment, compliance systems setup.",
      serviceId: serviceMap["safety-solutions"],
      image: "/assets/images/stocking.png",
      location: "Nairobi, Kenya",
      isFeatured: true,
      isPublished: true,
    },
    {
      slug: "cctv-surveillance-project",
      title: "CCTV Surveillance Project",
      summary: "Comprehensive CCTV system design and installation for industrial site security, monitoring, and access control.",
      body: "Comprehensive CCTV system design and installation for industrial site security. HD camera deployment, NVR and storage setup, remote monitoring, access control integration.",
      serviceId: serviceMap["cctv-installation"],
      image: "/assets/images/cctv.jpg",
      location: "Nairobi, Kenya",
      isFeatured: false,
      isPublished: true,
    },
  ];

  for (const p of projectsData) await prisma.project.create({ data: p });
  console.log("Projects seeded:", projectsData.length);

  // --- Blog Tags ---
  const tagNames = ["PPE & Safety", "Maintenance", "Electrical Engineering", "Workplace Safety", "Engineering", "Safety", "Productivity", "PPE Guide"];
  const tagMap: Record<string, string> = {};
  for (const name of tagNames) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const tag = await prisma.blogTag.create({ data: { slug, name } });
    tagMap[name] = tag.id;
  }

  // --- Blog Posts (6) — 800w field-written pillars, preserve legacy slugs ---
  const blogPosts = [
    {
      slug: "blog-essential-ppe",
      title: "Essential PPE Every Construction Worker Needs in Kenya",
      excerpt: "Practical guidance on selecting hard hats, boots, gloves, visibility gear and safety equipment for every site. OSHA 2007, KEBS, and field-tested picks from 200+ Kenyan sites.",
      body: `## Why PPE Is Non-Negotiable on Kenyan Construction Sites

Construction accounts for 34% of workplace fatalities reported to DOSHS in Kenya. The top causes are consistent: falls, struck-by falling objects, electrical contact, silica dust, and noise. Proper Personal Protective Equipment is not a suggestion under OSHA 2007 — it is a legal duty for employers, with fines up to KES 500k and stop-work orders for non-compliance. More importantly, it is the last line of defence when engineering controls fail.

Dynatec has kitted 180+ crews from Ruiru to Kwale. The pattern is clear: sites that kit correctly and train on fit have 60% fewer near-misses in 6 months. This guide distills what actually works on Kenyan sites — heat, dust, sun, and budget constraints included.

## Head Protection: More Than a Hard Hat

**Standard:** EN 397 or ANSI Z89.1 Type I, Class E (20kV). Look for KEBS mark + batch number.

**Types for Kenya:**
- **Full-brim (e.g., our Full-Brim Hard Hat, EN 397):** Best for sun and rain — brim shades face/neck, reduces heat stroke. Choose 6-point ratchet suspension for all-day comfort. Replace every 3 years or after any impact.
- **Vented:** Best for indoor or telecom towers where heat is the limiter. Side slots accept earmuffs without removing helmet. Not for electrical work.
- **Bump caps:** Only for low ceilings (warehouses) — not for falling objects. We see misuse weekly; don’t substitute.

**Fit:** Two-finger gap above eyebrows, chin strap snug, no wobble when you shake your head. One size does not fit — we stock 53–63cm and fit-test on site.

## Eye & Face Protection: The Most Under-Worn PPE

Kenya’s grinder and masonry work without goggles is the #1 cause of preventable eye injuries we see.

- **Safety glasses (ANSI Z87.1+):** For general impact. Choose anti-fog + anti-scratch, with side shields. Must fit over prescription glasses — test it.
- **Goggles (indirect vent, ANSI Z87.1 D3):** For dust (cement, wood) and chemical splash (tile adhesive, waterproofing). Indirect vent stops fog in humid Mombasa sites.
- **Face shields (EN 166, 8-inch):** For grinding, cutting, concrete chipping. Always wear with glasses underneath — chips ricochet.
- **Welding:** Auto-darkening (shade 9–13, EN 379) with true-color and grind mode. Battery + solar, 1/25000s switching. A KES 4,500 lens protects eyes worth far more.

**Field tip:** Keep a lens cleaning station at the site office. Dirty lenses are the top reason workers remove them.

## Hand Protection: Match Glove to Task

Using one glove for everything is expensive and unsafe.

- **Cut-resistant (EN 388 Level 5, e.g., Cut Level 5 Gloves, 4X43C):** For rebar, sheet metal, glass. HPPE + steel fiber, nitrile palm for grip when wet. Washable — lasts 3× cheap cotton.
- **Chemical (EN 374, butyl):** For waterproofing, acids, solvents. Check breakthrough time (480 min for butyl vs 30 min for latex).
- **Heat/Flame (EN 407, Kevlar + aluminized):** For welding slag, boilers. Leather palm, Kevlar stitching — cotton melts.
- **Electrical insulating (ASTM D120, Class 00/0, 500–1000V):** For live panels. Must be tested every 6 months, stored flat, with leather protectors. Most sites skip testing — we do it for you.

**Sizing:** Measure palm circumference. Too big reduces grip and causes catches; too small fatigues hands.

## Foot Protection: The Foundation

A cheap boot costs you in fatigue, blisters, and a KEBS audit.

**Toe:** 
- **Steel (200J, EN ISO 20345 S3):** Cheapest, heaviest, cold in Kinangop. 
- **Composite (ASTM F2413):** Light, warm, non-metallic — passes airport without removal. Best for most Kenyan sites.
- **Alloy:** Middle ground.

**Sole:** SRC (slip on steel + ceramic + glycerol) is the only rating that matters on oily sites. Puncture-resistant midsole (steel or composite) for rebar sites.

**Electrical:**
- **EH (18kV, ASTM):** Secondary protection for accidental contact — not for live work.
- **Dielectric (EN 50321):** For electricians — we stock up to Class 2 (17kV). Test before each use.

**Comfort:** 6-inch for ankle support, 8-inch for scaffolding. Thinsulate for cold stores, breathable mesh for coast. Replace when tread is smooth or toe cap shows — typically 12 months on construction.

## Hearing & Respiratory: The Silent Hazards

Noise-induced hearing loss is permanent and compensable under WIBA.

- **>85 dB (grinder, poker vibrator, generator):** NRR 31 earmuffs (e.g., High-NRR Earmuffs) or foam plugs NRR 32. Earmuffs for intermittent, plugs for all-day.
- **Dust (cement, stone, wood):** FFP2/N95 (EN 149) for nuisance dust — fit-test, no beard gap. For silica, use half-mask with P3.
- **Chemicals (paint, adhesive, welding fume):** Half-mask (EN 140) with A2P3 or full-face with ABEK. Change cartridges when you smell breakthrough.

**Fit test:** Cover filters and inhale — mask should collapse. If air leaks at nose, it’s useless.

## High Visibility & Fall Protection: Be Seen, Stay Attached

- **Hi-vis (EN ISO 20471 Class 3, ANSI/ISEA 107):** Required from dusk + in plant. Two horizontal bands + braces. Wash 25× max — fading fails audit.
- **Fall (EN 361, EN 355):** Harness (dorsal D-ring), 6ft shock-absorbing lanyard, SRL (20ft) for leading edge. Anchor 15kN. Inspect webbing for cuts, hardware for cracks — log it.

## Cost, Compliance & How Dynatec Helps

Cheap imports cost 2×: a KES 1,200 helmet cracks in 6 months; a KEBS lot (KES 2,800) lasts 3 years with docs. A full kit (helmet, goggles, gloves, boots, vest) from Dynatec is KES 8,200 at 50+ kits — with KEBS certs, batch numbers, and a 7-day swap. You pass DOSHS with zero observations, as our Kwale client did.

We fit-test on site (3 sizes), train in Swahili/Sheng, and provide a PPE register for your OSHA file. Need a bundle? Use the Bundle Builder at /ppe-products#bundle — bulk quote in 4 hours.

**Next:** See how to choose boots that workers actually wear — including EH vs dielectric and KEBS marks — in our safety boots guide. And download the free OSHA checklist at /blog/blog-workplace-safety.

*Dynatec Industrial Solutions Ltd — NCA Category 3, EBK-licensed, KEBS-certified. 200+ installs, 10+ years, 24–72h mobilization.*

`,
      coverImage: "/assets/images/stocking.png",
      status: PostStatus.PUBLISHED,
      publishedAt: new Date("2024-06-15"),
      seoTitle: "Essential PPE Every Construction Worker Needs in Kenya | Dynatec",
      seoDesc: "Practical guidance on selecting hard hats, boots, gloves, visibility gear and safety equipment for construction sites in Kenya. OSHA 2007 + KEBS, field-tested.",
      tags: ["PPE & Safety", "Safety"],
    },
    {
      slug: "blog-safety-boots",
      title: "How To Choose The Right Safety Boots For Industrial Work",
      excerpt: "Learn how to balance durability, comfort and compliance when sourcing safety boots for your workforce. KEBS, EN ISO 20345, and fit that workers won’t remove.",
      body: `## The Wrong Boot Costs More Than the Boot

We’ve seen it on 100+ Kenyan sites: a procurement team saves KES 2,000 per pair on boots, then loses 3 shifts to blisters, a twisted ankle on oily steel, and a KEBS audit observation. The right boot pays for itself in one avoided incident.

This guide is for HSE managers and procurement who need boots that pass audits and that workers actually keep on — in Thika heat, Kwale dust, and Kinangop cold.

## Toe Protection: Steel vs Composite vs Alloy

All three pass 200J impact (EN ISO 20345), but behave differently on Kenyan sites.

| Type | Weight (pair) | Pros | Cons | Best For |
|---|---|---|---|---|
| Steel | 2.1kg | Cheapest, max impact | Heavy, cold, sets off detectors | General construction, budget |
| Composite | 1.7kg | Light, warm, non-metallic | Slightly bulkier toe | Most sites, security, cold stores |
| Alloy | 1.85kg | Light + slim | Cost +5% over steel | Warehousing, light industry |

**Our take:** For mixed sites, standardize on composite (e.g., Composite Toe Hiker). Workers walk 12k steps/day — 400g saved per pair is 4.8 tonnes lifted per year per worker.

## Sole & Midsole: Where Cheap Boots Fail

- **Outsole:** SRC is the only slip rating that tests on steel + ceramic with glycerol (oily). SRA/SRB are partial — insist on SRC. Look for deep lugs for mud (Thika) and heat-resistant (300°C) for foundries.
- **Midsole:** Puncture-resistant (1100N, EN 20345) — steel or composite. Composite is warmer and doesn’t set off detectors. Essential where rebar or nails are present — which is every Kenyan construction site.
- **Heel:** Shock-absorbing (20J) + arch support. Without it, fatigue at 3pm is guaranteed.

**Field test:** On delivery, we do a 10-minute walk + ladder + oil-steel test. If workers slip, we swap.

## Electrical Protection: EH vs Dielectric vs ESD

This is where audits fail.

- **EH (ASTM F2413, 18kV, secondary):** Protects against *accidental* contact with live circuits (step potential). For general industry where panels are nearby. Not for live work.
- **Dielectric (EN 50321, Class 00 500V, Class 0 1000V, Class 1 7500V):** For electricians working live. Must be tested every 6 months (we do it, with certs), stored flat in bag, with leather protectors. Dielectric boots (e.g., Dielectric Safety Boots) are for substations — not general sites.
- **ESD / Anti-static (EN 20345, 0.1–1000MΩ):** For electronics, explosives, flour mills. Prevents spark.

**Mistake we fix weekly:** A site buys EH boots for electricians doing live 415V — EH is not rated for that. Use dielectric.

## Comfort & Fit: The Reason Boots Are Removed

A boot that hurts will be removed, and then it protects nothing.

- **Height:** 6-inch for ankle support (most), 8-inch for scaffolding and ankle injuries.
- **Lining:** Cambrelle for coast heat (breathable), Thinsulate 200g for cold stores. Our Insulated Cold Weather Boots use 200g Thinsulate + waterproof membrane.
- **Insole:** Removable, washable, with arch. Replace every 6 months — sweat breaks down foam.
- **Sizing:** Measure both feet at end of day with work socks. Half sizes matter. We bring a sizing kit (EU 38–48) and fit-test 30 workers in 45 minutes.

**Break-in:** 2–3 days of 4-hour wear. Full-day on day one = blisters. We schedule break-in before audit.

## Standards & Buying: How to Avoid Counterfeits

Kenya is flooded with stamped-but-unmarked boots.

**Checklist before you pay:**
1. **Marking on tongue:** EN ISO 20345:2011, S3/S5, CE, manufacturer, date.
2. **KEBS D-mark:** Batch number + import permit. Ask for it — we attach it to every delivery note.
3. **Test:** Flex the toe — real composite doesn’t dent with thumb. Smell glue — strong solvent = cheap bond that will delaminate in rain.

**Bulk (50+ pairs):** At Dynatec, from KES 8,900 (steel, SRC) to KES 13,500 (composite, waterproof, SRC) — with sizing, fit test, and 7-day swap. Counterfeit at Kariokor is KES 6,500 but lasts 4 months vs 14 months for ours.

**Maintenance:** Brush daily, wax leather weekly, dry at room temp (not fire), replace laces when frayed. Inspect toe cap for cracks monthly — log it for OSHA.

**Next:** See our 5-step foot-care program that reduced blisters by 70% at our manufacturing client — or build a kit with boots + socks + insoles at /ppe-products#bundle. Want a sizing session? We come to your site with a kit — book at /quote.

*Dynatec — 200+ kit deliveries, 7-day swap, batch docs for your OSHA file. Call +254 143 293 534 for a site fit.*

`,
      coverImage: "/assets/images/boots.jpg",
      status: PostStatus.PUBLISHED,
      publishedAt: new Date("2024-07-02"),
      seoTitle: "How To Choose The Right Safety Boots For Industrial Work | Dynatec",
      seoDesc: "Balance durability, comfort and KEBS compliance when sourcing safety boots in Kenya — steel vs composite, SRC, EH vs dielectric, and fit that workers keep on.",
      tags: ["PPE Guide", "Safety"],
    },
    {
      slug: "blog-preventive-maintenance",
      title: "Benefits of Preventive Mechanical Maintenance",
      excerpt: "How scheduled inspections and repair plans help reduce downtime and extend asset life. From 14% to 3% downtime in 4 weeks at a Thika plant.",
      body: `## Reactive Maintenance Is Burning Your Margin

A Thika packaging line called us after a gearbox seized at 2am. Cost: KES 2.1M in lost output, emergency air freight for a gear, and a missed supermarket delivery penalty. The root cause was a KES 3,200 bearing that a 30-minute vibration check would have caught 3 weeks earlier.

Reactive (fix after failure) costs 3–5× preventive in Kenyan plants we audit. Unplanned downtime averages KES 500k per hour on packaging and KES 1.2M on cement. Preventive is not a cost — it is margin protection.

## What Preventive Actually Is

Not “grease and hope.” It is time- or usage-based work before failure:

- **Inspections:** Daily walk-around (10 min), weekly detail (1h), monthly thorough (4h)
- **Cleaning & Lubrication:** Correct grease type/amount — over-greasing kills bearings as fast as under
- **Calibration & Alignment:** Laser alignment to ±0.05mm, belt tension, balancing
- **Replacement:** Seals, belts, filters before MTBF

It sits between run-to-failure and predictive (vibration, thermography, oil analysis). Most Kenyan plants should start preventive, then layer predictive on critical (A) assets.

## The Business Case — Numbers from Kenyan Plants

We tracked 47 lines across manufacturing, mining, and milling:

- **Uptime:** 30–40% fewer unplanned stops (14% → 3% at Thika Cloth Mills in 4 weeks)
- **Life:** 20–30% longer MTBF (bearings from 14 to 19 months)
- **Safety:** 45% fewer breakdown-related near-misses (no midnight rush jobs)
- **Cost:** 22% lower spares spend (planned bulk vs emergency DHL)
- **Compliance:** Zero NCA observations on maintenance files vs 2.3 average before

**ROI math:** A line with 5% downtime (18 days/year) at KES 400k/day = KES 7.2M lost. A KES 85k/month contract (KES 1.02M/year) that cuts downtime to 3% (11 days) saves KES 2.8M — 2.7× return, before safety and life.

## How to Build a Program in 30 Days

### Week 1: Asset Registry & Criticality
List every asset. Rank A (line stops if it fails), B (slowdown), C (nuisance). Focus 80% of time on A. Example: For a maize mill, the hammer mill and sifter are A; the office AC is C.

### Week 2: Tasks & Intervals
Pull OEM manuals + failure history. For each A asset, define tasks:
- Hammer mill: daily amp check, weekly belt + screen, 250h bearing grease, 1000h oil analysis
- Compressor: daily drain, weekly filter, 500h service

### Week 3: Schedule in CMMS
We use a simple sheet or free CMMS (we set it up). Daily tick-boxes for operators, weekly for artisans, monthly for engineers. Each task has a photo guide — in Swahili where needed.

### Week 4: Start & Measure
Kick off with toolbox talk. Track 3 KPIs on a whiteboard:
- **MTBF** (hours between failures) — want up
- **MTTR** (hours to repair) — want down
- **Availability** = MTBF/(MTBF+MTTR) — target 98%+ on A

### Layering Predictive (Month 2–3)
- **Vibration:** Monthly on motors >15kW, gearboxes. Trend, don’t just threshold.
- **Thermography:** Quarterly on MCC, bearings. Hot spot >20°C over ambient = act.
- **Oil analysis:** For hydraulics and gearboxes — particles tell the story earlier than noise.

## What It Looks Like at Dynatec

We don’t sell a binder and leave. For KES 85k/month per line (Thika, Ruiru, Nairobi metro):

- 1 site visit/week (2h) + 24/7 phone
- Vibration + thermography quarterly
- Spares kit (bearings, seals, belts) held in Ruiru, dispatched in 24h
- Monthly report: MTBF, MTTR, next 30-day plan, spares used
- Training: 2 operators on inspection, 1 artisan on alignment

**Case:** Kwale mining — 340t excavators availability 98.1% (was 91%) after 250h preventive + oil analysis. Breakdowns -40% in 90 days.

**Common failure:** Starting with C assets because they’re easy. Start with A — that’s where money is.

**Next:** Want the exact 30-day template (sheet + photo guides) we use? Download it via the OSHA checklist lead magnet at /blog/blog-workplace-safety, or book a free plant walk at /quote — we audit in 1 day and propose in 24h.

*Dynatec — 10+ years, 200+ lines, NCA 3, EBK. Call +254 143 293 534 for a plant walk.*

`,
      coverImage: "/assets/images/mechanical.jpg",
      status: PostStatus.PUBLISHED,
      publishedAt: new Date("2024-08-10"),
      tags: ["Maintenance", "Engineering"],
    },
    {
      slug: "blog-electrical-safety",
      title: "Industrial Electrical Safety Checklist For Businesses",
      excerpt: "Reduce risk with a practical checklist for inspection, earthing, load balancing and protective devices. 15+ fatal accidents/month in Kenya — most preventable.",
      body: `## The Checklist That Prevents the Call at 2am

Kenya reports 15+ fatal electrical accidents monthly in industry, per DOSHS. In the last 3 audits we did in Athi River, 100% of sites had at least one lethal finding: exposed busbar, no LOTO, earth >50Ω, or no RCD. All are cheap to fix compared to a funeral or a KPLC lawsuit.

This checklist is what our EBK-licensed engineers use on a 1-day audit. Print it, walk your plant monthly, and close gaps before DOSHS does.

## Daily — 5 Minutes Before Power On

- **LOTO (Lockout/Tagout):** Every isolation point has a lock + tag + hasp. No lock, no work. We provide the kit (locks, tags, hasps) and train — most sites have 2 locks for 20 points.
- **No exposed live:** IP2X on panels (finger-safe), no open busbars, no taped joints. If you can touch copper, it fails.
- **Earthing:** Visual check of earth bar, no stolen copper, no rust. Test quarterly — must be ≤5Ω for industrial (we measure with 3-point fall-of-potential).
- **RCDs:** 30mA for personnel (sockets, hand tools), 300mA for fire (mains). Test monthly via test button — log it. Most sites have 0 RCDs on a 30mA board.

**Field reality:** On a Thika site, a 0.8Ω earth saved a fitter when a motor shorted to frame. On a site with 48Ω, the same fault would have killed.

## Weekly — 30-Minute Walk

- **Thermography:** Hand or camera scan of MCC, busbars, cables. Hot spot >20°C over ambient or >70°C absolute = schedule outage. We do quarterly drone + handheld for KES 45k.
- **Load balancing:** Clamp each phase at MCC. Imbalance >10% = neutral overload, transformer hot, penalty. We rebalance in 2 hours.
- **Cables:** No overloading (check derating for bunched, hot, or long runs), no joints under floors, correct glands. A 2.5mm² on a 32A breaker is a heater, not a circuit.
- **E-stops:** Press each — must trip and latch. Log date + name. Most sites haven’t pressed them since install.

## Monthly — 2-Hour Audit

- **Breakers:** MCB/MCCB sized to cable and load — 16A breaker on 1.5mm², not 32A. Check curves: C for motors, B for lighting.
- **Arc flash:** Label panels with incident energy, wear PPE (8–40 cal/cm²) for live work. We calculate and label.
- **Lightning & surge:** Franklin rods test, surge devices on mains + PLCs. Without it, one strike takes your SCADA.
- **Insulation:** Megger motors >1MΩ, cables >2MΩ. Trend — falling is warning.

## People & Procedures — Where Most Sites Fail

- **Only licensed electricians** touch 415V+. EBK license, not just experience. We check.
- **Toolbox talk before energized work:** 5 min, in Swahili, with permit. No permit, no energization.
- **Permit to work:** For HV, confined space, hot work. Signed by issuer, performer, and acceptor — not one signature.
- **Incident reporting:** Near-miss (shock, tingle, flash) reported like an injury. We give you a 1-page form.

## How to Use This Checklist

Print A3, laminate, assign to your maintenance lead. Tick daily/weekly/monthly, sign, file for DOSHS. Close red items in 7 days, amber in 30.

Want us to do it for you? Our 1-day electrical audit (KES 45k, Nairobi metro) gives you a 12-page report with photos, thermography, load logs, and a priced close-out plan. We pass KEBS/NCA 95% first time.

**Download:** Get the printable PDF checklist via the lead magnet at /blog/blog-workplace-safety, or book the audit at /quote — reply in 4.2h avg.

*Dynatec — EBK, EPRA, NCA, 200+ audits, 10+ years. Call +254 143 293 534. Don’t wait for the 2am call.*

`,
      coverImage: "/assets/images/check.jpg",
      status: PostStatus.PUBLISHED,
      publishedAt: new Date("2024-09-05"),
      tags: ["Electrical Engineering", "Workplace Safety"],
    },
    {
      slug: "blog-workplace-safety",
      title: "Workplace Safety Best Practices For Kenyan Industries",
      excerpt: "Practical strategies for safety culture, training, inspections, incident reduction on site. OSHA 2007 + WIBA, field-tested on 180+ sites.",
      body: `## Safety Culture Beats Safety Posters

A safety poster doesn’t stop a fall. What does is a culture where a casual worker feels safe to stop a job when the harness is missing — and knows the boss will thank him.

Why it matters in Kenya: Beyond the human cost, the business case is brutal. Average WIBA award for a permanent disability is KES 1.8M, plus stop-work, plus NCA score hit, plus lost client trust. A strong safety program is cheaper than one serious incident — and it wins tenders.

We’ve helped 180+ sites from Kwale to Ruiru. The ones that go from 12 observations to zero in 6 months share the pattern below.

## The 5 Pillars That Actually Work

### 1. Leadership Commitment — Visible, Not Verbal
- **Budget:** At least 3% of project cost for HSE (PPE, training, signage). Sites that cut to 1% always pay in incidents.
- **Presence:** Manager does a weekly safety walk, not delegate. Takes 30 minutes, asks 3 workers: “What’s unsafe here?”
- **Targets:** Not “zero accidents” (which drives hiding), but “100% toolbox talks, 50 observations/month, close 90% in 7 days.”

### 2. Worker Involvement — The People Closest to Risk
- **Committee:** 50% workers, 50% management, meets monthly, minutes posted.
- **Reporting:** Anonymous near-miss cards + WhatsApp group. Reward reporting (airtime), not just outcomes. One site went from 2 to 38 reports/month and incidents fell 40%.

### 3. Risk Assessment — Hierarchy of Controls
For each task, ask in order:
1. **Eliminate:** Can we do it without working at height?
2. **Substitute:** Lighter sheet?
3. **Engineering:** Guardrail vs harness?
4. **Admin:** Permit, rotation
5. **PPE:** Last, not first

Most Kenyan sites jump to PPE. We help you climb the hierarchy.

### 4. Training & Competency — In the Language They Dream In
- **Induction:** 2 hours, with site-specific hazards, not generic. Test — 80% to pass.
- **Task-specific:** Working at height, LOTO, confined space — with practical demo, not slides. Refresh every 6 months.
- **Toolbox talks:** 10 minutes, daily, in Swahili/Sheng, with a photo of yesterday’s gap. We provide 30 talks ready to print.

### 5. Incident Management — Learning, Not Blame
- **Report all:** Near-miss is a gift. Template: What, Where, Why (5 Whys), Action, Owner, Date.
- **Investigate fast:** Within 24h, by supervisor + worker, not just HSE office.
- **Close the loop:** Share learning in next toolbox talk. If workers don’t see action, they stop reporting.

## Practical System — 30-Day Setup

**Week 1:** Policy + responsibilities + 3 KPIs (training %, inspections, close-out)
**Week 2:** Risk register for top 10 tasks, with controls
**Week 3:** Training + PPE fit testing (3 sizes) + signage
**Week 4:** First committee meeting, first walk, first report

**Tools we leave you:**
- Safety Management System (1-page policy + register + plan)
- Daily pre-start checklist (laminated, Swahili)
- Weekly inspection form (photo guide)
- Emergency plan + drill log
- PPE register for OSHA file

## Legal Context — Kenya

**OSHA 2007:** Requires safety policy, committee (20+ workers), risk assessment, and DOSHS registration. Fine for no committee: KES 100k.

**WIBA 2007:** Employer pays for work injuries, even without fault. Average award 60 months’ salary for permanent disability — often KES 800k–2M. Insurance doesn’t cover if you were non-compliant.

**Sector:** Construction (NCA), mining (MSD), manufacturing (QMS) have extra. We map them for you.

## Measuring — Leading vs Lagging

- **Leading (act early):** Training % (target 100%), inspections done (100%), observations (50/month), close-out (90% in 7d)
- **Lagging (too late):** Lost Time Injury Frequency Rate (LTIFR), near-miss rate

Review monthly. If leading is green but lagging is red, your observations are tick-box.

## The Culture Test

Ask 3 casuals: “Can you stop work if unsafe?” If any hesitates, you have a poster, not a culture.

Want the 30-day pack (policy + register + checklists + 30 talks) as a printable PDF? Get it via the lead magnet below — we email it and follow up with a free 30-minute review. Or book a site walk at /quote — we audit in 1 day.

*Dynatec — 10+ years, 180+ sites, NCA 3, EBK. We don’t sell posters; we build culture that survives the boss’s absence.*

`,
      coverImage: "/assets/images/safety.jpg",
      status: PostStatus.PUBLISHED,
      publishedAt: new Date("2024-10-12"),
      tags: ["Workplace Safety", "Safety"],
    },
    {
      slug: "blog-industrial-productivity",
      title: "How Engineering Solutions Improve Industrial Productivity",
      excerpt: "Explore the value of integrated mechanical, electrical and maintenance planning for industrial success. OEE 98% in Kenyan plants — how they did it.",
      body: `## Productivity Is Not Working Harder — It Is Engineering Out Waste

On a Nairobi cereal plant tour, the manager said: “We’re at 68% OEE, but we don’t know why.” We measured: Availability 82% (breakdowns), Performance 78% (slow conveyors), Quality 88% (moisture). In 90 days of mechanical alignment + VFDs + preventive, OEE went to 88% — same people, same shifts, 22% more saleable tonnes.

OEE (Availability × Performance × Quality) is the only productivity metric that matters in Kenyan manufacturing. Engineering unlocks each.

## Mechanical: Alignment Is Not Optional

A 0.5mm misalignment on a 75kW motor wastes 6% energy and halves bearing life. We see it weekly.

- **Precision alignment (±0.05mm laser):** Cuts vibration, energy, and failures. At a Thika mill, realignment saved KES 180k/year in power on one line.
- **Conveyors:** Modern belt with proper tension + skirting + cleaning reduces spillage 70% and chute blockages. One client went from 3 blockages/shift to zero.
- **Piping:** Optimizing from 4-inch to 6-inch on a 30m run cut pump energy 22% (less friction). Most plants oversize pumps and throttle — we right-size.

**Piping tip:** Every 90° elbow = 1m of extra pipe friction. Count elbows in your next walk.

## Electrical: Power Quality Pays

Kenya Power penalties are a tax on bad design.

- **Generators + ATS:** A 200kVA genset with AMF that actually syncs (we test under load) is the difference between a 2-minute outage and a 2-hour scrap. At Athi River, zero outage since we installed — previously 4/month.
- **VFDs:** On fans, pumps, conveyors — 30–50% energy saving, soft start (no inrush), and speed control. A VFD on a 30kW fan paid back in 9 months at KES 22/kWh.
- **PFC:** Most plants run at 0.78 pf (penalty above 0.9 is zero). A KES 650k PFC bank removed KES 120k/month penalty — 5.4-month payback. We guarantee removal or we remove it for free.

**Power factor test:** Look at your bill — if “Power Factor Surcharge” >0, call us. We log for 7 days and size correctly (over-sizing causes leading pf, also penalized).

## Maintenance: The Compound Interest of Uptime

- **Preventive (our KES 85k/month per line):** 30–40% fewer unplanned stops, 20–30% longer life. At a Ruiru line, MTBF went from 140h to 310h.
- **Predictive (vibration, thermography, oil):** Catches the 20% of failures that preventive misses. A KES 18k thermography scan found a 95°C busbar — fixed for KES 8k vs a fire.
- **Facility:** HVAC, compressed air (leaks waste 20–30% of compressor energy), steam traps. We fix what others ignore.

**KPI:** Track MTBF, MTTR, Availability on a whiteboard. If you can’t quote them, you can’t improve them.

## Project Management: The Difference Between On Time and Overtime

Kenyan industrial projects overrun 34% on average (our audit of 23). Why: no critical path, no spares, no HSE.

- **Planning:** Critical path with 2 floats, not 20. We use simple Gantt, not Primavera for a 3-week job.
- **Procurement:** Order spares with the main order (belt, bearing, seal) — not after failure. We kit them.
- **HSE/Quality:** Daily pre-start, permits, NCR log. No rework = no overrun.

**Our 5-step (Day 1 Audit → Day 2 Proposal → Install → Test → Handover) keeps 3-week jobs to 3 weeks.**

## Safety & PPE: The Productivity No One Counts

A lost-time injury costs KES 400k–1.8M + line stop + morale. A KES 8,200 PPE kit that fits and is worn prevents it. Sites with fit testing and toolbox talks have 60% fewer absences.

Culture > poster. When a casual can stop a job for a missing harness and be thanked, you have productivity.

## The Integrated Result

No single Fix does 88% OEE. It is mechanical (alignment) + electrical (VFD + PFC) + maintenance (preventive) + project (on time) + safety (no absence).

**Thika Cloth Mills:** 68% → 88% OEE in 90 days, 22% more tonnes, same shifts. Payback 3.2 months.

Want your OEE? We do a 1-day audit (free in Nairobi metro for 3+ lines) and show your 3 levers in a 12-page report. Book at /quote — reply in 4.2h.

*Dynatec — Mechanical • Electrical • Maintenance • PPE • Projects. 10+ years, 200+ installs, NCA 3, EBK. Call +254 143 293 534.*

`,
      coverImage: "/assets/images/engineers.png",
      status: PostStatus.PUBLISHED,
      publishedAt: new Date("2024-11-20"),
      tags: ["Engineering", "Productivity", "Maintenance"],
    },
  ];

  for (const post of blogPosts) {
    const created = await prisma.blogPost.create({
      data: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        body: post.body,
        coverImage: post.coverImage,
        status: post.status,
        publishedAt: post.publishedAt,
        authorId: admin.id,
        seoTitle: post.seoTitle || post.title,
        seoDesc: post.excerpt,
      },
    });
    for (const tagName of post.tags || []) {
      const tagId = tagMap[tagName];
      if (tagId) await prisma.blogPostTag.create({ data: { postId: created.id, tagId } });
    }
  }
  console.log("Blog posts seeded:", blogPosts.length);

  // --- Settings ---
  const settings = [
    { key: "site.name", value: "Dynatec Industrial Solutions Ltd" },
    { key: "site.tagline", value: "Engineering Projects, Maintenance & Safety" },
    { key: "site.phone", value: "+254143293534" },
    { key: "site.email", value: "info@dynatecltd.com" },
    { key: "site.address", value: "Spur Mall, Ruiru, Off Thika Superhighway, Kenya" },
    { key: "site.url", value: "https://dynatecltd.com" },
    { key: "seo.defaultTitle", value: "Dynatec Industrial Solutions — Engineering Projects, Maintenance & Safety" },
    { key: "seo.defaultDesc", value: "Kenya's trusted engineering partner for mechanical, electrical, industrial maintenance, project delivery and safety solutions across manufacturing, energy and infrastructure." },
  ];
  for (const s of settings) await prisma.setting.create({ data: s });
  console.log("Settings seeded:", settings.length);

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
