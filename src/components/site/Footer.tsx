import Link from "next/link";
import Image from "next/image";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container">
        <div className="grid gap-10 pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:pt-16 lg:pb-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <Image src="/assets/images/logo.png" alt="Dynatec Industrial Solutions" width={160} height={40} className="mb-5 h-10 w-auto brightness-0 invert" />
            <p className="mb-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Precision. Performance. Progress. — Your trusted partner for industrial engineering solutions in East Africa.
            </p>
            <p className="text-xs text-slate-500">NCA Category 3 • EBK Licensed • KEBS Certified • OSHA 2007 Compliant</p>
          </div>

          <div>
            <h4 className="font-heading mb-5 text-lg">Services</h4>
            <ul className="space-y-3">
              <li><Link href="/service/mechanical-engineering" className="text-sm text-slate-400 hover:text-white transition-colors">Mechanical Engineering</Link></li>
              <li><Link href="/service/electrical-engineering" className="text-sm text-slate-400 hover:text-white transition-colors">Electrical Engineering</Link></li>
              <li><Link href="/service/industrial-maintenance" className="text-sm text-slate-400 hover:text-white transition-colors">Industrial Maintenance</Link></li>
              <li><Link href="/service/project-management" className="text-sm text-slate-400 hover:text-white transition-colors">Project Management</Link></li>
              <li><Link href="/service/cctv-installation" className="text-sm text-slate-400 hover:text-white transition-colors">CCTV & Security Solutions</Link></li>
              <li><Link href="/service/safety-solutions" className="text-sm text-slate-400 hover:text-white transition-colors">Safety Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading mb-5 text-lg">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sm text-slate-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/industries" className="text-sm text-slate-400 hover:text-white transition-colors">Industries</Link></li>
              <li><Link href="/projects" className="text-sm text-slate-400 hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/contact" className="text-sm text-slate-400 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/quote" className="text-sm text-slate-400 hover:text-white transition-colors">Request a Quote</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading mb-5 text-lg">Contact</h4>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-brand mt-0.5">📍</span>
                <span className="text-sm text-slate-400">Spur Mall, Ruiru<br />Off Thika Superhighway<br />Kenya</span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand">📞</span>
                <a href="tel:+254143293534" className="text-sm text-slate-400 hover:text-white transition-colors">+254 143 293 534</a>
              </li>
              <li className="flex gap-3">
                <span className="text-brand">✉️</span>
                <a href="mailto:info@dynatecltd.com" className="text-sm text-slate-400 hover:text-white transition-colors">info@dynatecltd.com</a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a href="https://www.linkedin.com/company/dynatec-industrial-solutions" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-slate-400 hover:text-white transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.85v2.24h.05c.54-1.02 1.87-2.1 3.84-2.1 4.11 0 4.87 2.71 4.87 6.23V24h-4v-7.19c0-1.71-.03-3.92-2.39-3.92-2.39 0-2.76 1.87-2.76 3.8V24h-4V8z"/></svg>
              </a>
              <a href="https://www.facebook.com/dynatecindustrial" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-slate-400 hover:text-white transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9V12h2.54V9.8c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.76-1.61 1.54V12h2.74l-.44 2.89h-2.3v6.99C18.34 21.12 22 16.99 22 12z"/></svg>
              </a>
              <a href="https://www.instagram.com/dynatecindustrial" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-slate-400 hover:text-white transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden><path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.054 1.965.24 2.42.4a4.92 4.92 0 011.78 1.04c.5.5.88 1.12 1.04 1.78.16.46.35 1.25.4 2.42.06 1.27.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.965-.4 2.42a4.92 4.92 0 01-1.04 1.78 4.92 4.92 0 01-1.78 1.04c-.46.16-1.25.35-2.42.4-1.27.06-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.965-.24-2.42-.4a4.92 4.92 0 01-1.78-1.04 4.92 4.92 0 01-1.04-1.78c-.16-.46-.35-1.25-.4-2.42C2.212 15.584 2.2 15.2 2.2 12s.012-3.584.07-4.85c.054-1.17.24-1.965.4-2.42a4.92 4.92 0 011.04-1.78A4.92 4.92 0 015.51 2.67c.46-.16 1.25-.35 2.42-.4C8.416 2.212 8.8 2.2 12 2.2zm0 1.8c-3.13 0-3.507.01-4.747.068-.92.04-1.402.2-1.73.333-.44.185-.75.408-1.08.738-.33.33-.553.64-.738 1.08-.133.33-.294.81-.333 1.73-.058 1.24-.068 1.617-.068 4.747s.01 3.507.068 4.747c.04.92.2 1.402.333 1.73.185.44.408.75.738 1.08.33.33.64.553 1.08.738.33.133.81.294 1.73.333 1.24.058 1.617.068 4.747.068s3.507-.01 4.747-.068c.92-.04 1.402-.2 1.73-.333.44-.185.75-.408 1.08-.738.33-.33.553-.64.738-1.08.133-.33.294-.81.333-1.73.058-1.24.068-1.617.068-4.747s-.01-3.507-.068-4.747c-.04-.92-.2-1.402-.333-1.73a3.4 3.4 0 00-.738-1.08 3.4 3.4 0 00-1.08-.738c-.33-.133-.81-.294-1.73-.333C15.507 4.01 15.13 4 12 4zm0 3.6a4.4 4.4 0 110 8.8 4.4 4.4 0 010-8.8zm0 1.8a2.6 2.6 0 100 5.2 2.6 2.6 0 000-5.2zm4.95-1.95a1.05 1.05 0 110 2.1 1.05 1.05 0 010-2.1z"/></svg>
              </a>
              <a href="https://twitter.com/dynatecindustrial" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-slate-400 hover:text-white transition-colors">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden><path d="M22.46 6c-.77.35-1.6.6-2.46.71a4.28 4.28 0 001.88-2.37 8.59 8.59 0 01-2.72 1.04 4.27 4.27 0 00-7.28 3.9 12.12 12.12 0 01-8.8-4.46 4.27 4.27 0 001.32 5.7 4.24 4.24 0 01-1.93-.53v.05a4.27 4.27 0 003.43 4.18 4.3 4.3 0 01-1.92.07 4.27 4.27 0 003.99 2.96 8.56 8.56 0 01-5.3 1.83c-.34 0-.68-.02-1.01-.06a12.08 12.08 0 006.55 1.92c7.86 0 12.16-6.51 12.16-12.16 0-.19-.01-.38-.02-.57A8.68 8.68 0 0024 4.56a8.4 8.4 0 01-2.4.66 4.23 4.23 0 001.86-2.34z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 py-7 pb-24 text-center lg:pb-7">
          <p className="text-sm text-slate-500">© {year} Dynatec Industrial Solutions Ltd. All rights reserved.</p>
          <p className="mt-1 text-xs text-slate-600">NCA Category 3 • EBK Licensed • KEBS Certified • OSHA 2007 Compliant • Spur Mall, Ruiru</p>
        </div>
      </div>

      {/* Floating WhatsApp — icon only on mobile, slightly above sticky CTA */}
      <a
        href="https://wa.me/254143293534?text=Hello%20Dynatec,%20I%20would%20like%20to%20inquire%20about%20your%20engineering%20solutions."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-[88px] right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl lg:bottom-6 lg:right-6 lg:h-auto lg:w-auto lg:gap-3 lg:rounded-full lg:px-6 lg:py-3.5 lg:pl-5"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 lg:h-6 lg:w-6"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span className="hidden text-sm font-semibold lg:inline">Chat with us</span>
      </a>
    </footer>
  );
}
