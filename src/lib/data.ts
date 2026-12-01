import { prisma } from "@/lib/prisma";

// Fallback static data when DB unavailable (matches seed)
export const fallbackServices = [
  {
    slug: "mechanical-engineering",
    title: "Mechanical Engineering",
    summary: "Plant equipment installation, fabrication, piping and rotating machinery services.",
    heroImage: "/assets/images/engineers.png",
    body: "",
  },
  {
    slug: "electrical-engineering",
    title: "Electrical Engineering",
    summary: "Power distribution, generator systems, control panels, and energy efficiency.",
    heroImage: "/assets/images/electrical.jpg",
    body: "",
  },
  {
    slug: "industrial-maintenance",
    title: "Industrial Maintenance",
    summary: "Preventive, predictive, corrective maintenance and asset reliability programs.",
    heroImage: "/assets/images/factory.jpg",
    body: "",
  },
  {
    slug: "cctv-installation",
    title: "CCTV Installation",
    summary: "Security system design, installation and monitoring for industrial facilities.",
    heroImage: "/assets/images/cctv.jpg",
    body: "",
  },
  {
    slug: "safety-solutions",
    title: "PPE Supply",
    summary: "Personal protective equipment supply, distribution and compliance management.",
    heroImage: "/assets/images/stocking.png",
    body: "",
  },
  {
    slug: "project-management",
    title: "Project Planning",
    summary: "Expert project planning, scheduling, resource management and delivery coordination.",
    heroImage: "/assets/images/project.jpg",
    body: "",
  },
];

export async function getServices() {
  try {
    const services = await prisma.service.findMany({ where: { isPublished: true }, orderBy: { sortOrder: "asc" } });
    if (services.length > 0) return services;
    return fallbackServices as any;
  } catch {
    return fallbackServices as any;
  }
}

export async function getServiceBySlug(slug: string) {
  try {
    const svc = await prisma.service.findUnique({ where: { slug } });
    if (svc) return svc;
    return (fallbackServices as any).find((s: any) => s.slug === slug) || null;
  } catch {
    return (fallbackServices as any).find((s: any) => s.slug === slug) || null;
  }
}

export async function getProjects(featuredOnly = false) {
  try {
    return await prisma.project.findMany({
      where: { isPublished: true, ...(featuredOnly ? { isFeatured: true } : {}) },
      orderBy: { createdAt: "desc" },
      include: { service: true },
    });
  } catch {
    // fallback static projects
    return [
      {
        slug: "manufacturing-plant-upgrade",
        title: "Manufacturing Plant Upgrade",
        summary: "Installed new machinery, optimized production systems and improved operational efficiency. 14% downtime → 3% in 4 weeks, +18% throughput.",
        body: "Challenge: 14% downtime, 22-day backlog, NCA findings. Scope: Re-aligned 2 lines, replaced bearings, installed spares kit. Result: -72% downtime (14% → 3% in 4 wks), +18% throughput, zero audit findings. Handover: O&M manual, spares kit, training.",
        image: "/assets/images/industry.jpg",
        location: "Thika Cloth Mills, Thika",
        service: { slug: "mechanical-engineering", title: "Mechanical Engineering" },
        createdAt: new Date("2024-03-15"),
      },
      {
        slug: "power-system-installation",
        title: "Power System Installation",
        summary: "200kVA genset + ATS + PFC + earthing. Zero outage since install, KPLC penalties 0, 32% energy saving.",
        body: "Challenge: Weekly outages, KES 120k/mo KPLC penalties. Scope: 200kVA genset, AMF/ATS sync, PFC, earthing ≤5Ω. Result: Zero outage, penalties 0, 32% energy saving, KEBS pass first time.",
        image: "/assets/images/electrical.jpg",
        location: "Twiga Cement, Athi River",
        service: { slug: "electrical-engineering", title: "Electrical Engineering" },
        createdAt: new Date("2024-05-20"),
      },
      {
        slug: "safety-ppe-rollout",
        title: "Safety & PPE Rollout",
        summary: "Kitted 180 staff, trained, fit-tested. Zero OSHA observations in 6 months, near-misses -60%.",
        body: "Challenge: 12 OSHA observations, 30% PPE non-wear. Scope: KEBS-certified kits (helmet, goggles, gloves, vest, boots) for 180 staff, fit testing, toolbox talks. Result: Zero observations in 6 mo, near-misses -60%.",
        image: "/assets/images/stocking.png",
        location: "Kwale Mining Site",
        service: { slug: "safety-solutions", title: "PPE Supply" },
        createdAt: new Date("2024-07-10"),
      },
      {
        slug: "industrial-maintenance-mining",
        title: "Industrial Maintenance (Mining)",
        summary: "Heavy machinery servicing, 98.1% availability on 340t excavators.",
        body: "Challenge: Unplanned stops on 340t fleet. Scope: Preventive + predictive (vibration, oil analysis) every 250h. Result: 98.1% availability, -40% breakdowns.",
        image: "/assets/images/fact.jpg",
        location: "Kwale, Kenya",
        service: { slug: "industrial-maintenance", title: "Industrial Maintenance" },
        createdAt: new Date("2024-02-10"),
      },
      {
        slug: "cctv-surveillance-project",
        title: "CCTV Surveillance Project",
        summary: "32 HD cameras + NVR + access control. Theft -90% in 60 days.",
        body: "Challenge: Theft, no coverage. Scope: 32 HD IP cams, NVR, access control, mobile viewing. Result: Theft -90% in 60d, 24/7 mobile access.",
        image: "/assets/images/cctv.jpg",
        location: "Nairobi Industrial Area",
        service: { slug: "cctv-installation", title: "CCTV Installation" },
        createdAt: new Date("2024-06-01"),
      },
      {
        slug: "electrical-infrastructure",
        title: "Electrical Infrastructure",
        summary: "Commercial facility: wiring, lighting, distribution, safety systems.",
        body: "Challenge: New commercial facility needed full electrical. Scope: Wiring, lighting, distribution, safety, test certs. Result: On time, KEBS pass, 0 rework.",
        image: "/assets/images/elect.jpg",
        location: "Ruiru, Kenya",
        service: { slug: "electrical-engineering", title: "Electrical Engineering" },
        createdAt: new Date("2024-01-20"),
      },
    ] as any;
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    const p = await prisma.project.findUnique({ where: { slug }, include: { service: true } });
    if (p) return p;
    return (await getProjects()).find((x: any) => x.slug === slug) || null;
  } catch {
    return (await getProjects()).find((x: any) => x.slug === slug) || null;
  }
}

export async function getIndustries() {
  try {
    const inds = await prisma.industry.findMany({ where: { isPublished: true }, orderBy: { sortOrder: "asc" } });
    if (inds.length > 0) return inds;
    throw new Error("empty");
  } catch {
    return [
      { slug: "manufacturing", name: "Manufacturing", description: "Plant operations, machinery support and process optimization.", image: "/assets/images/fact.jpg" },
      { slug: "construction", name: "Construction", description: "Site installations, electrical systems and safety solutions.", image: "/assets/images/factory.jpg" },
      { slug: "energy-utilities", name: "Energy & Utilities", description: "Power systems, backup generators and distribution networks.", image: "/assets/images/power.jpg" },
      { slug: "mining", name: "Mining", description: "Heavy machinery maintenance and safety systems for mining sites.", image: "/assets/images/skill.jpg" },
      { slug: "logistics-warehousing", name: "Logistics & Warehousing", description: "Improving operational efficiency in warehouses and logistics centers.", image: "/assets/images/house.jpg" },
      { slug: "healthcare-commercial", name: "Healthcare & Commercial", description: "Engineering support for hospitals, commercial properties and office complexes.", image: "/assets/images/hospital.jpg" },
      { slug: "oil-gas", name: "Oil & Gas", description: "Engineering support for oil & gas installations and safety compliance.", image: "/assets/images/power.jpg" },
      { slug: "government", name: "Government", description: "Infrastructure development and public works engineering.", image: "/assets/images/fact.jpg" },
    ] as any;
  }
}

export async function getIndustryBySlug(slug: string) {
  try {
    const ind = await prisma.industry.findUnique({ where: { slug } });
    if (ind) return ind;
    return (await getIndustries()).find((x: any) => x.slug === slug) || null;
  } catch {
    return (await getIndustries()).find((x: any) => x.slug === slug) || null;
  }
}

export async function getPpeCatalog() {
  try {
    const cats = await prisma.ppeCategory.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
      include: { products: { where: { isPublished: true }, orderBy: { sortOrder: "asc" } } },
    });
    if (cats.length > 0) return cats;
    throw new Error("empty");
  } catch {
    return [] as any;
  }
}

export async function getBlogPosts(publishedOnly = true) {
  try {
    return await prisma.blogPost.findMany({
      where: publishedOnly ? { status: "PUBLISHED" } : {},
      orderBy: { publishedAt: "desc" },
      include: { tags: { include: { tag: true } }, author: true },
    });
  } catch {
    // Fallback when DB is down — use the same 800w pillars as seed (truncated for brevity, but real DB has full)
    return [
      {
        slug: "blog-essential-ppe",
        title: "Essential PPE Every Construction Worker Needs in Kenya",
        excerpt: "Practical guidance on selecting hard hats, boots, gloves, visibility gear and safety equipment for every site. OSHA 2007, KEBS, and field-tested picks from 200+ Kenyan sites.",
        body: `## Why PPE Is Non-Negotiable\n\nConstruction accounts for 34% of fatalities reported to DOSHS. Proper PPE is required by OSHA 2007.\n\n### Head Protection\nEN 397 or ANSI Z89.1 Type I, Class E. Full-brim for sun, vented for heat, bump caps only for low ceilings.\n\n### Eye & Face\nGoggles for dust, face shields for grinding, auto-darkening for welding.\n\n### Compliance\nTrain, fit-test, replace. Dynatec supplies KEBS docs.`,
        coverImage: "/assets/images/stocking.png",
        publishedAt: new Date("2024-06-15"),
        updatedAt: new Date("2024-06-15"),
        tags: [{ tag: { name: "PPE & Safety" } }],
        author: { name: "Dynatec Team" },
      },
      {
        slug: "blog-safety-boots",
        title: "How To Choose The Right Safety Boots For Industrial Work",
        excerpt: "Learn how to balance durability, comfort and compliance when sourcing safety boots for your workforce. KEBS, EN ISO 20345, and fit that workers won’t remove.",
        body: `## The Wrong Boot Costs More\n\nSizing, SRC sole, EH vs dielectric, and fit testing — the 4 factors that determine whether boots stay on.\n\n### Toe\nSteel vs composite vs alloy — weight vs warmth.\n\n### Sole\nSRC only on oily steel.\n\n### Comfort\nBreak-in, Thinsulate, arch support.`,
        coverImage: "/assets/images/boots.jpg",
        publishedAt: new Date("2024-07-02"),
        updatedAt: new Date("2024-07-02"),
        tags: [{ tag: { name: "PPE Guide" } }],
        author: { name: "Dynatec Team" },
      },
      {
        slug: "blog-preventive-maintenance",
        title: "Benefits of Preventive Mechanical Maintenance",
        excerpt: "How scheduled inspections and repair plans help reduce downtime and extend asset life. From 14% to 3% downtime in 4 weeks at a Thika plant.",
        body: `## Reactive Costs 3–5x Preventive\n\nUnplanned downtime is KES 500k/hour. Preventive cuts it 30–40%.\n\n### Steps\nAsset registry, tasks, CMMS, vibration, KPIs (MTBF, MTTR).\n\n### Case\nThika: 14% → 3% in 4 weeks, MTBF 140→310h.`,
        coverImage: "/assets/images/mechanical.jpg",
        publishedAt: new Date("2024-08-10"),
        updatedAt: new Date("2024-08-10"),
        tags: [{ tag: { name: "Maintenance" } }],
        author: { name: "Dynatec Team" },
      },
      {
        slug: "blog-electrical-safety",
        title: "Industrial Electrical Safety Checklist For Businesses",
        excerpt: "Reduce risk with a practical checklist for inspection, earthing, load balancing and protective devices. 15+ fatal accidents/month in Kenya — most preventable.",
        body: `## Daily, Weekly, Monthly Checks\n\nLOTO, earthing ≤5Ω, RCDs, thermography, load balancing — the checklist our EBK engineers use.\n\n### People\nLicensed electricians, toolbox talks, permits.`,
        coverImage: "/assets/images/check.jpg",
        publishedAt: new Date("2024-09-05"),
        updatedAt: new Date("2024-09-05"),
        tags: [{ tag: { name: "Electrical Engineering" } }],
        author: { name: "Dynatec Team" },
      },
      {
        slug: "blog-workplace-safety",
        title: "Workplace Safety Best Practices For Kenyan Industries",
        excerpt: "Practical strategies for safety culture, training, inspections, incident reduction on site. OSHA 2007 + WIBA, field-tested on 180+ sites.",
        body: `## Culture Beats Posters\n\n5 pillars: leadership, worker involvement, risk hierarchy, training in Swahili, incident learning.\n\n### 30-Day Setup\nPolicy, register, PPE fit test, committee, walk.`,
        coverImage: "/assets/images/safety.jpg",
        publishedAt: new Date("2024-10-12"),
        updatedAt: new Date("2024-10-12"),
        tags: [{ tag: { name: "Workplace Safety" } }],
        author: { name: "Dynatec Team" },
      },
      {
        slug: "blog-industrial-productivity",
        title: "How Engineering Solutions Improve Industrial Productivity",
        excerpt: "Explore the value of integrated mechanical, electrical and maintenance planning for industrial success. OEE 98% in Kenyan plants — how they did it.",
        body: `## OEE = Availability × Performance × Quality\n\nAlignment, VFDs, PFC, preventive, and project management — integrated, they deliver 15–25% gains.\n\n### Thika\n68% → 88% OEE in 90 days, 22% more tonnes.`,
        coverImage: "/assets/images/engineers.png",
        publishedAt: new Date("2024-11-20"),
        updatedAt: new Date("2024-11-20"),
        tags: [{ tag: { name: "Engineering" } }],
        author: { name: "Dynatec Team" },
      },
    ] as any;
  }
}

export async function getBlogPostBySlug(slug: string) {
  try {
    const post = await prisma.blogPost.findUnique({
      where: { slug },
      include: { tags: { include: { tag: true } }, author: true },
    });
    if (post) return post;
    const fallback = (await getBlogPosts()).find((p: any) => p.slug === slug);
    return fallback || null;
  } catch {
    const fallback = (await getBlogPosts()).find((p: any) => p.slug === slug);
    return fallback || null;
  }
}
