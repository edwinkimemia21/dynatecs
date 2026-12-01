import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { getBlogPosts } from "@/lib/data";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: "Engineering Blog Kenya | Industrial Maintenance, PPE & Electrical Safety | Dynatec",
  description: "Expert engineering insights, industrial maintenance guides, electrical safety tips, workplace safety articles, PPE recommendations, and industrial best practices from Dynatec Industrial Solutions Ltd Kenya.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const breadcrumb = jsonLdBreadcrumb([
    { name: "Home", item: "https://dynatecltd.com/" },
    { name: "Blog", item: "https://dynatecltd.com/blog" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

      <section className="section bg-white">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-5 inline-flex rounded-full bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand">Dynatec knowledge hub</span>
            <h1 className="font-heading text-4xl leading-tight text-steel sm:text-5xl lg:text-6xl">Engineering insights, safety guidance and industrial best practice.</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">Practical articles on mechanical and electrical engineering, industrial maintenance, workplace safety and PPE for Kenya’s industries.</p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {posts.map((post: any) => (
              <article key={post.slug} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image src={post.coverImage || "/assets/images/meta.jpg"} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5 lg:p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{post.tags?.[0]?.tag?.name || post.tags?.[0]?.name || "Article"}</span>
                  <h3 className="mt-2.5 line-clamp-2 font-heading text-xl leading-snug text-steel">{post.title}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex text-sm font-semibold text-brand">Read article →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container">
          <div className="section-head mx-auto max-w-2xl text-center">
            <p className="eyebrow">Field notes, not theory</p>
            <h2 className="font-heading text-3xl leading-tight text-steel sm:text-4xl">Why Kenyan engineers read this before they buy.</h2>
          </div>
          <div className="mx-auto max-w-4xl text-sm leading-relaxed text-slate-600">
            <p>
              Most <strong>engineering blogs in Kenya</strong> are generic imports. Ours is field-written by EBK-licensed engineers who maintain 47 lines across Thika, Ruiru, and Kwale. Every article answers a question we heard on site last week: <em>“Which boots pass KEBS S3?”</em> <em>“How do I stop KPLC penalties?”</em> <em>“What’s the cheapest way to cut downtime without buying new machines?”</em> That’s why procurement, HSE, and plant managers bookmark us — not for theory, but for <strong>checklists, costs, and Kenyan regs</strong> (OSHA 2007, WIBA, NCA, KEBS) they can copy into their next toolbox talk or audit file.
            </p>
            <p>
              Start with <Link href="/blog/blog-essential-ppe" className="text-brand font-semibold hover:underline">essential PPE</Link> and <Link href="/blog/blog-safety-boots" className="text-brand font-semibold hover:underline">safety boots</Link> if you kit staff, <Link href="/blog/blog-preventive-maintenance" className="text-brand font-semibold hover:underline">preventive maintenance</Link> if your line stops weekly, or <Link href="/blog/blog-electrical-safety" className="text-brand font-semibold hover:underline">electrical safety checklist</Link> if your MCC runs hot. Each 800-word pillar links to the <Link href="/service/mechanical-engineering" className="text-brand font-semibold hover:underline">service</Link> that fixes it and the <Link href="/projects" className="text-brand font-semibold hover:underline">case study</Link> that proves it. Prefer a PDF? Download the <strong>OSHA compliance checklist</strong> at the end of any post — 2 pages, used by 180+ sites to pass DOSHS with zero observations — and get our spares pricing follow-up.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2 text-xs">
            {["PPE Kenya", "Safety Boots Kenya", "Preventive Maintenance Kenya", "Electrical Safety Kenya", "Workplace Safety Kenya", "Industrial Productivity"].map((k) => (
              <span key={k} className="rounded-full border bg-white px-3 py-1 font-medium text-slate-600">{k}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight bg-brand text-white">
        <div className="container text-center">
          <h2 className="font-heading text-3xl leading-tight sm:text-4xl">Need this applied to your plant?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/90">Our engineers audit in 1 day and send a fixed-price proposal in 24h — with spares, KEBS docs and a 2-year warranty.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/quote" className="rounded-xl bg-white px-7 py-3 font-semibold text-brand transition hover:bg-slate-100">Request a quote</Link>
            <a href="tel:+254143293534" className="rounded-xl border border-white/50 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Call +254 143 293 534</a>
          </div>
        </div>
      </section>
    </>
  );
}
