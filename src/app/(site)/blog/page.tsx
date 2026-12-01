import Image from "next/image";
import Link from "next/link";
import { buildMetadata, jsonLdBreadcrumb } from "@/lib/seo";
import { getBlogPosts } from "@/lib/data";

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

      <section className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="container">
          <nav className="flex text-sm text-slate-500">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <span className="font-medium text-steel">Blog</span>
          </nav>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex rounded-full bg-brand/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand mb-6">Dynatec Knowledge Hub</span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-steel mb-6">Engineering Insights, Safety Guidance & Industrial Best Practices</h1>
            <p className="text-lg text-slate-600 leading-relaxed">Practical articles on mechanical and electrical engineering, industrial maintenance, workplace safety, PPE solutions for Kenya&apos;s industries.</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {posts.map((post: any) => (
              <article key={post.slug} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl flex flex-col">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image src={post.coverImage || "/assets/images/meta.jpg"} alt={post.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-bold text-brand uppercase tracking-[0.2em]">{post.tags?.[0]?.tag?.name || post.tags?.[0]?.name || "Article"}</span>
                  <h3 className="font-heading text-xl text-steel mt-3 mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex text-brand font-semibold text-sm">Read Article →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container max-w-5xl mx-auto">
          <h2 className="font-heading text-3xl text-steel mb-6 text-center">Why Kenyan Engineers Read Dynatec’s Blog Before They Buy</h2>
          <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-600">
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
    </>
  );
}
