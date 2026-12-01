import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getBlogPostBySlug, getBlogPosts, getPpeCatalog, getServices } from "@/lib/data";
import { buildMetadata, jsonLdBlogPosting, jsonLdBreadcrumb } from "@/lib/seo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { sanitizeHtml } from "@/lib/sanitize";
import { flowParas } from "@/components/site/RichText";
import { getPrice, formatKES } from "@/lib/ppePricing";

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p: any) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.coverImage || "https://dynatecltd.com/assets/images/meta.jpg",
    type: "article",
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post = await getBlogPostBySlug(slug);
  if (!post && !slug.startsWith("blog-")) {
    post = await getBlogPostBySlug(`blog-${slug}`);
  }
  if (!post) notFound();

  // Sidebar data — PPEs + Services (with fallbacks handled in UI)
  const [ppeCategories, services] = await Promise.all([getPpeCatalog(), getServices()]);
  // Prepare featured PPE products — one per category for diversity (up to 4)
  const featuredPpeProducts: Array<{ slug: string; name: string; description: string; image: string | null; badge?: string | null; categoryName: string; categorySlug: string }> =
    ppeCategories.length > 0
      ? ppeCategories
          .slice(0, 4)
          .map((cat: any) => {
            const first = cat.products?.[0];
            if (!first) return null;
            return {
              slug: first.slug,
              name: first.name,
              description: first.description,
              image: first.image,
              badge: first.badge,
              categoryName: cat.name,
              categorySlug: cat.slug,
            };
          })
          .filter(Boolean) as any
      : [];
  // Fallback PPE products when DB is empty (matches seed)
  const fallbackPpeProducts = [
    { slug: "full-brim-hard-hat", name: "Full-Brim Hard Hat", image: "/assets/images/brim.jpg", categoryName: "Head Protection", categorySlug: "head-protection" },
    { slug: "cut-level-5-gloves", name: "Cut Level 5 Gloves", image: "/assets/images/cut.jpg", categoryName: "Hand Protection", categorySlug: "hand-protection" },
    { slug: "steel-toe-work-boots", name: "Steel Toe Work Boots", image: "/assets/images/steel.jpg", categoryName: "Safety Footwear", categorySlug: "safety-footwear" },
    { slug: "n95-ffp2-masks", name: "N95 / FFP2 Masks", image: "/assets/images/n95.jpg", categoryName: "Respiratory Protection", categorySlug: "respiratory-protection" },
  ];
  const displayPpeProducts = featuredPpeProducts.length > 0 ? featuredPpeProducts : (fallbackPpeProducts as any);

  const hasPpeData = ppeCategories.length > 0;

  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Blog", item: "https://dynatecltd.com/blog" },
    { name: post.title, item: `https://dynatecltd.com/blog/${post.slug}` },
  ]);
  const posting = jsonLdBlogPosting({
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage || "https://dynatecltd.com/assets/images/meta.jpg",
    url: `https://dynatecltd.com/blog/${post.slug}`,
    datePublished: post.publishedAt ? new Date(post.publishedAt).toISOString() : undefined,
    dateModified: post.updatedAt ? new Date(post.updatedAt).toISOString() : undefined,
  });

  const rawBody: string = typeof post.body === "string" ? post.body : "";
  const wordCount = rawBody.split(/\s+/).filter(Boolean).length;
  const readingMins = Math.max(3, Math.ceil(wordCount / 180));
  const headings = Array.from(rawBody.matchAll(/^## (.*$)/gm)).map((m) => m[1]);
  const headingSlug = (s: string) =>
    s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").slice(0, 80);

  const slugify = (s: string) =>
    s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").slice(0, 80);

  const mdInline = (s: string) =>
    s.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-steel">$1</strong>');

  // Block-based markdown → HTML: headings/lists keep structure, long text
  // blocks are flowed into short 1–2 sentence paragraphs (first = lede)
  // so articles read as scannable sections, not walls of text.
  const htmlParts: string[] = [];
  let paraIndex = 0;
  for (const block of rawBody.split(/\n\n+/)) {
    const t = block.trim();
    if (!t) continue;
    if (/^(##|###|- )/m.test(t)) {
      const converted = t
        .replace(/^## (.*$)/gm, (_m, h: string) => `<h2 id="${slugify(h)}" class="font-heading text-3xl text-steel mt-10 mb-4 scroll-mt-20">${mdInline(h)}</h2>`)
        .replace(/^### (.*$)/gm, (_m, h: string) => `<h3 class="font-semibold text-steel mt-6 mb-3 text-xl">${mdInline(h)}</h3>`)
        .replace(/^\- (.*$)/gm, (_m, li: string) => `<li class="ml-6 list-disc text-slate-600">${mdInline(li)}</li>`);
      htmlParts.push(converted);
      continue;
    }
    for (const chunk of flowParas([t])) {
      const cls =
        paraIndex === 0
          ? "text-lg font-medium leading-relaxed text-steel mb-5"
          : "text-slate-600 leading-relaxed mb-4";
      htmlParts.push(`<p class="${cls}">${mdInline(chunk)}</p>`);
      paraIndex++;
    }
  }
  const bodyHtml = sanitizeHtml(htmlParts.join("\n"));

  // Subject-specific author, lead magnet and CTA per post
  const postMeta: Record<string, { author: { name: string; role: string; initials: string; bio: string }; magnet: { title: string; desc: string; cta?: string; href: string }; help: { title: string; desc: string; primary: { label: string; href: string }; secondary: { label: string; href: string } }; checklistSubject: string }> = {
    "blog-essential-ppe": {
      author: { name: "James Mwangi, Safety Lead", role: "OSHA 2007 • KEBS PPE • 180 kits fitted", initials: "JM", bio: "James has kitted 180 crews from Ruiru to Kwale and logged 0 OSHA observations at 6mo for Thika. He fit-tests 3 sizes per item." },
      magnet: { title: "Download PPE Inspection Checklist", desc: "A1 poster + register for your OSHA file — helmet, goggles, gloves, boots, vest.", href: "/contact?magnet=ppe-inspection" },
      help: { title: "Need a PPE kit that workers actually wear?", desc: "We fit-test on site, train in Swahili/Sheng and attach KEBS docs — 7-day swap.", primary: { label: "Shop PPE Kit", href: "/ppe-products" }, secondary: { label: "Get Fit Test", href: "/quote?service=safety-solutions" } },
      checklistSubject: "PPE Inspection Checklist — blog-essential-ppe",
    },
    "blog-safety-boots": {
      author: { name: "Safety Team, Dynatec", role: "EN ISO 20345 • Sizing 38–48 • Thika fit-tested", initials: "ST", bio: "Our boot crew has sized 30 workers in 45 minutes at Thika, with SRC slip testing on oily steel. 70% fewer blisters after our 5-step program." },
      magnet: { title: "Download Boot Sizing & SRC Guide", desc: "EU 38–48, steel vs composite, EH vs dielectric, break-in plan.", href: "/contact?magnet=boot-sizing" },
      help: { title: "Boots that stay on for 12k steps/day?", desc: "We bring a sizing kit + oil-steel test to your site. 7-day swap if wrong.", primary: { label: "Build Boot Kit", href: "/ppe-products#safety-footwear" }, secondary: { label: "Book Sizing", href: "/quote?service=safety-solutions" } },
      checklistSubject: "Safety Boots Guide — blog-safety-boots",
    },
    "blog-preventive-maintenance": {
      author: { name: "Eng. Peter Kimemia, EBK", role: "Mechanical • 200+ lines • MTBF 140→310h", initials: "PK", bio: "Peter cut Thika downtime 14%→3% in 4 weeks with vibration + oil analysis and a 87-page O&M. He audits your line in 1 day." },
      magnet: { title: "Download 30-Day PM Template", desc: "Asset registry + 124 PM tasks + photo guides in Swahili — the Thika sheet.", href: "/contact?magnet=pm-template" },
      help: { title: "Want 98% uptime on your A-assets?", desc: "We do 250h PM + quarterly vibration/thermography for KES 85k/mo per line.", primary: { label: "Get PM Audit", href: "/quote?service=industrial-maintenance" }, secondary: { label: "See Maintenance", href: "/service/industrial-maintenance" } },
      checklistSubject: "Preventive Maintenance Template — blog-preventive-maintenance",
    },
    "blog-electrical-safety": {
      author: { name: "Eng. Faith Otieno, EBK", role: "Electrical • EPRA • 200+ audits", initials: "FO", bio: "Faith’s 1-day audit finds lethal 48Ω earth and missing RCDs — 12-page report with thermography, load log and priced close-out. 95% pass first time." },
      magnet: { title: "Download Electrical Safety Checklist", desc: "Daily/weekly/monthly ticks for LOTO, earthing ≤5Ω, RCDs, thermography.", href: "/contact?magnet=electrical-safety" },
      help: { title: "15+ fatal shocks/month in Kenya — is your plant next?", desc: "We do 1-day audit (KES 45k, Nairobi metro) with 12-page priced plan. Close red in 7 days.", primary: { label: "Book Electrical Audit", href: "/quote?service=electrical-engineering" }, secondary: { label: "See Electrical", href: "/service/electrical-engineering" } },
      checklistSubject: "Electrical Safety Checklist — blog-electrical-safety",
    },
    "blog-workplace-safety": {
      author: { name: "Dynatec HSE Team", role: "NCA 3 • OSHA 2007 • WIBA • 180 sites", initials: "HS", bio: "Our HSE team took Kwale from 12 to 0 observations in 6 months with 5 pillars, 50 obs/month and 90% close in 7 days. Culture, not posters." },
      magnet: { title: "Download 30-Day Safety Culture Pack", desc: "Policy + risk register + 30 toolbox talks + inspection forms — the Kwale pack.", href: "/contact?magnet=safety-culture" },
      help: { title: "From 12 observations to 0 in 6 months?", desc: "We build the 5-pillar system with your workers, in Swahili, and track on a whiteboard.", primary: { label: "Get Safety System", href: "/quote?service=safety-solutions" }, secondary: { label: "Learn Safety", href: "/service/safety-solutions" } },
      checklistSubject: "Workplace Safety Pack — blog-workplace-safety",
    },
    "blog-industrial-productivity": {
      author: { name: "Operations, Dynatec", role: "OEE 68→88% • 22% more tonnes", initials: "OP", bio: "Our ops team lifted Thika OEE 68→88% in 90 days with alignment ±0.05mm, VFDs and PM — same people, same shifts, 22% more saleable tonnes." },
      magnet: { title: "Download OEE Calculator", desc: "Availability × Performance × Quality — with Thika 68→88% example and 5 levers.", href: "/contact?magnet=oee-calculator" },
      help: { title: "68% OEE but don’t know why?", desc: "We measure OEE, then fix alignment, VFDs, and PM — integrated, not siloed. Audit in 1 day.", primary: { label: "Get OEE Audit", href: "/quote?service=project-management" }, secondary: { label: "See Projects", href: "/projects" } },
      checklistSubject: "OEE Guide — blog-industrial-productivity",
    },
  };
  const meta = postMeta[post.slug] || {
    author: post.author?.name ? { name: post.author.name, role: "EBK Licensed • Dynatec", initials: post.author.name.slice(0, 2).toUpperCase(), bio: `Author of ${post.title} — field-tested at Dynatec.` } : { name: "Dynatec Engineering Team", role: "EBK / KETRB Licensed • NCA Category 3", initials: "DT", bio: "We’ve delivered 200+ installs across Kenyan manufacturing, construction, and mining. This guide is field-tested — not theory. Need it applied to your plant? We audit in 1 day." },
    magnet: { title: "Download Checklist", desc: "Practical checklist from this guide for your OSHA file.", href: "/contact" },
    help: { title: "Need help implementing this?", desc: "Contact Dynatec for practical support — we’ll audit, propose fixed-price, and train your team. Avg reply 4.2h.", primary: { label: "Get Support", href: "/contact" }, secondary: { label: "Request Quote", href: "/quote" } },
    checklistSubject: `Checklist — ${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(posting) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />

      <section className="section bg-white">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="eyebrow">{post.tags?.[0]?.tag?.name || "Article"} • {readingMins} min read</p>
              <h1 className="font-heading text-4xl leading-tight text-steel mb-4">{post.title}</h1>
              <p className="text-lg leading-relaxed text-slate-600 mb-4">{post.excerpt}</p>
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                <span>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString("en-KE", { year: "numeric", month: "long", day: "numeric" }) : ""}</span>
                <span>• {readingMins} min • {wordCount} words</span>
                {post.author?.name && <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-steel">By {post.author.name} • EBK Licensed</span>}
              </div>
              {headings.length > 0 && (
                <div className="mt-6 rounded-2xl border bg-slate-50 p-4">
                  <p className="text-xs font-bold tracking-wider uppercase text-slate-500 mb-2">On this page</p>
                    <ul className="space-y-1 text-sm">
                      {headings.map((h) => (
                        <li key={h}><a href={`#${headingSlug(h)}`} className="text-brand hover:underline">→ {h}</a></li>
                      ))}
                    </ul>
                </div>
              )}
            </div>
            <div className="relative h-[320px] overflow-hidden rounded-2xl shadow-2xl sm:h-[420px]">
              <Image src={post.coverImage || "/assets/images/meta.jpg"} alt={post.title} fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pb-14 sm:pb-16 lg:pb-20">
        <div className="container">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px] xl:gap-10">
            {/* Main article column */}
            <div className="min-w-0">
              <article className="prose prose-slate max-w-none">
                <div className="text-slate-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
              </article>

              {/* Author box — subject-specific */}
              <div className="mt-10 flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:p-6">
                <div className="h-12 w-12 rounded-full bg-brand text-white flex items-center justify-center font-bold shrink-0">{meta.author.initials}</div>
                <div>
                  <p className="font-semibold text-steel">{meta.author.name} <span className="text-xs font-normal text-slate-500">• {meta.author.role}</span></p>
                  <p className="text-sm text-slate-600 mt-1">{meta.author.bio}</p>
                  <Link href="/quote" className="mt-2 inline-flex text-sm font-semibold text-brand">Book free audit →</Link>
                </div>
              </div>

              {/* Lead magnet — subject-specific */}
              <div className="mt-8">
                <div className="rounded-2xl border border-brand/20 bg-white p-5 lg:p-6">
                  <h3 className="font-semibold text-steel">{meta.magnet.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{meta.magnet.desc}</p>
                  <Link href={meta.magnet.href} className="mt-3 inline-flex bg-brand text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:brightness-110">Get magnet →</Link>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:p-8">
                <h3 className="font-semibold text-steel mb-2">{meta.help.title}</h3>
                <p className="text-slate-600 mb-4 text-sm">{meta.help.desc}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href={meta.help.primary.href} className="inline-flex bg-brand text-white px-6 py-3 rounded-xl font-semibold hover:brightness-110">{meta.help.primary.label}</Link>
                  <Link href={meta.help.secondary.href} className="inline-flex border border-slate-300 bg-white px-6 py-3 rounded-xl font-semibold hover:border-brand">{meta.help.secondary.label}</Link>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-2">
                {post.tags?.map((t: any) => (
                  <span key={t.tag?.slug || t.tag?.name} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-steel">#{t.tag?.name || t.tag}</span>
                ))}
              </div>
            </div>

            {/* Sidebar — PPEs + Services */}
            <aside className="space-y-5 self-start lg:sticky lg:top-28">
              {/* PPE Products Card */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="bg-slate-900 px-5 py-4 text-white">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading text-base font-semibold">PPE Products</h3>
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">{hasPpeData ? `${ppeCategories.flatMap((c: any) => c.products).length} items` : "32 items"}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">KEBS certified • 24h dispatch Ruiru • 7-day swap • Bulk from KES 8,200/kit</p>
                </div>

                {/* Categories list */}
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Shop by Category</p>
                  <div className="mt-3 grid gap-1.5">
                    {(hasPpeData ? ppeCategories : [
                      { slug: "head-protection", name: "Head Protection", products: [{}, {}, {}, {}] },
                      { slug: "eye-face-protection", name: "Eye & Face Protection", products: [{}, {}, {}, {}] },
                      { slug: "hand-protection", name: "Hand Protection", products: [{}, {}, {}, {}] },
                      { slug: "safety-footwear", name: "Safety Footwear", products: [{}, {}, {}, {}] },
                      { slug: "hearing-protection", name: "Hearing Protection", products: [{}, {}, {}, {}] },
                      { slug: "respiratory-protection", name: "Respiratory Protection", products: [{}, {}, {}, {}] },
                      { slug: "body-high-visibility", name: "Body & High Visibility", products: [{}, {}, {}, {}] },
                      { slug: "fall-protection", name: "Fall Protection & Lifelines", products: [{}, {}, {}, {}] },
                    ] as any).slice(0, 8).map((cat: any) => (
                      <Link key={cat.slug} href={`/ppe-products#${cat.slug}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm transition hover:border-brand hover:bg-white hover:shadow-sm group">
                        <span className="font-medium text-steel group-hover:text-brand">{cat.name}</span>
                        <span className="flex items-center gap-1.5">
                          <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-slate-600 border">{cat.products?.length ?? 4}</span>
                          <span className="text-slate-400 group-hover:text-brand">›</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/ppe-products" className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110">
                    View All PPE — Shop Now →
                  </Link>
                </div>

                {/* Featured products */}
                <div className="border-t bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Featured Products</p>
                  <div className="mt-3 grid gap-3">
                    {displayPpeProducts.map((p: any) => {
                      const price = getPrice(p.slug);
                      return (
                        <Link key={p.slug} href={`/ppe-products/${p.slug}`} className="group flex gap-3 rounded-xl border bg-white p-3 hover:border-brand/30 hover:shadow-md transition">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                            <Image src={p.image || "/assets/images/meta.jpg"} alt={p.name} fill className="object-cover group-hover:scale-105 transition duration-300" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold uppercase tracking-wide text-brand truncate">{p.categoryName}</p>
                            <p className="line-clamp-2 text-sm font-semibold leading-tight text-steel group-hover:text-brand">{p.name}</p>
                            <p className="mt-1 text-sm font-bold text-steel">{formatKES(price)} <span className="text-xs font-normal text-slate-400 line-through">{formatKES(Math.round(price * 1.18))}</span></p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <a href="https://wa.me/254143293534?text=Hello%20Dynatec%2C%20I%20read%20your%20blog%20and%20need%20a%20PPE%20quote." target="_blank" className="flex-1 inline-flex items-center justify-center rounded-xl bg-[#25D366] px-3 py-2.5 text-xs font-bold text-white hover:brightness-110">WhatsApp Quote</a>
                    <Link href="/ppe-products#bundle" className="flex-1 inline-flex items-center justify-center rounded-xl border bg-white px-3 py-2.5 text-xs font-semibold hover:bg-slate-50">Build Bundle</Link>
                  </div>
                  <p className="mt-2 text-center text-xs text-slate-500">M-Pesa Till 123456 • COD • Free delivery &gt;KES 25k</p>
                </div>
              </div>

              {/* Services Card */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="px-5 pt-5">
                  <h3 className="font-heading text-base font-semibold text-steel">Engineering Services</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">One partner from audit to handover — NCA 3 • EBK • 200+ installs • 24–72h mobilization</p>
                </div>
                <div className="p-5 pt-3">
                  <div className="grid gap-2">
                    {services.map((s: any) => (
                      <Link key={s.slug} href={`/service/${s.slug}`} className="group flex gap-3 rounded-xl border border-slate-200 p-3 hover:border-brand/30 hover:bg-slate-50 transition">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white text-xs font-bold group-hover:bg-brand transition">
                          {s.title.split(" ").map((w: string) => w[0]).slice(0, 2).join("")}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold leading-tight text-steel group-hover:text-brand">{s.title}</p>
                          <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">{s.summary}</p>
                        </div>
                        <span className="ml-auto shrink-0 self-center text-slate-400 group-hover:text-brand">›</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/services" className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-900 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-900 hover:text-white transition">
                    Explore All Services →
                  </Link>
                </div>
                <div className="border-t bg-slate-900 px-5 py-4 text-white">
                  <p className="text-sm font-semibold">Need a fixed-price quote in 24h?</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">1-day audit (free in Nairobi metro for contracts &gt;3 mo) → proposal with spares, timeline, KEBS docs.</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Link href="/quote" className="inline-flex items-center justify-center rounded-xl bg-brand px-3 py-2.5 text-xs font-bold text-white hover:brightness-110">Request Quote</Link>
                    <a href="tel:+254143293534" className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-semibold hover:bg-white/20">Call Engineer</a>
                  </div>
                  <p className="mt-2 text-center text-xs text-slate-400">Avg reply 4.2h • 2-year warranty</p>
                </div>
              </div>

              {/* Quick Contact / Trust mini */}
              <div className="rounded-2xl border bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Why Dynatec?</p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
                  <li className="flex gap-2"><span className="text-emerald-600">✓</span> KEBS D-mark + EN test report per batch — DOSHS pass first time</li>
                  <li className="flex gap-2"><span className="text-emerald-600">✓</span> Fit-test 3 sizes on site — helmet 53–63, boots 38–48, gloves 7–11</li>
                  <li className="flex gap-2"><span className="text-emerald-600">✓</span> 24h dispatch Ruiru • Spur Mall • 3 mobile teams</li>
                  <li className="flex gap-2"><span className="text-emerald-600">✓</span> Training in Swahili/Sheng + PPE register for OSHA file</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-tight border-t border-slate-200 bg-slate-50">
        <div className="container max-w-3xl text-center">
          <h3 className="font-heading text-2xl text-steel mb-3">Want the checklist without the form?</h3>
          <p className="text-slate-600 mb-4 text-sm">Email <a href="mailto:info@dynatecltd.com" className="text-brand font-semibold">info@dynatecltd.com</a> with subject “{meta.checklistSubject}” and we’ll reply with PDF + spares pricing.</p>
          <Link href="/blog" className="text-sm font-semibold text-brand hover:underline">← Back to all articles</Link>
        </div>
      </section>

      <section className="section-tight bg-brand text-white">
        <div className="container text-center">
          <h2 className="font-heading text-3xl leading-tight sm:text-4xl">Need this checklist applied on site?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">Book a 1-day audit — we turn the checklist into a priced action plan in 24h, with KEBS docs and a 2-year warranty.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-3 font-semibold text-brand transition hover:bg-slate-100">Request a quote</Link>
            <a href="tel:+254143293534" className="rounded-xl border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Call +254 143 293 534</a>
          </div>
        </div>
      </section>
    </>
  );
}
