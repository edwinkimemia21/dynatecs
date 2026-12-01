import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-6 py-24">
      <div className="text-center max-w-xl">
        <p className="font-heading text-brand text-8xl sm:text-9xl leading-none mb-6">404</p>
        <h1 className="font-heading text-3xl sm:text-4xl text-steel leading-tight mb-4">This page took an unplanned shutdown.</h1>
        <p className="text-slate-600 leading-relaxed mb-8">The page you are looking for may have been moved or no longer exists. Let&apos;s get you back to something that works — our engineers are good at that.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="inline-flex items-center justify-center gap-2 bg-brand text-white font-semibold px-8 py-4 rounded-lg text-lg shadow-lg shadow-brand/25 hover:brightness-110">
            Back to Homepage
          </Link>
          <Link href="/services" className="inline-flex items-center justify-center gap-2 border-2 border-slate-300 hover:border-brand text-steel font-semibold px-8 py-4 rounded-lg text-lg">
            Explore Our Services
          </Link>
        </div>
        <p className="mt-10 text-sm text-slate-500">
          Need help right away? <Link href="/contact" className="text-brand font-medium hover:underline">Contact our team</Link> or call <a href="tel:+254143293534" className="text-brand font-medium hover:underline">+254 143 293 534</a>.
        </p>
      </div>
    </div>
  );
}
