import Link from "next/link";

const CATEGORIES = [
  "Wedding Venues",
  "Photography & Videography",
  "Decoration & Florist",
  "Catering Services",
  "Makeup & Styling",
  "Wedding Fashion",
];

export function Footer() {
  return (
    <footer className="border-t border-[#e8e4df] bg-[#fbfaf8] text-[#161616]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 border-b border-[#e8e4df] pb-12 lg:grid-cols-[1.1fr_repeat(4,1fr)_1.1fr]">
          <div>
            <Link href="/" className="inline-block font-serif text-[2rem] leading-none tracking-[-0.04em] text-[#161616]">
              wedplan<span className="text-primary">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-[#6b6b6b]">
              New York’s wedding marketplace for venues, vendors, and planning — all in one place.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="https://www.instagram.com" aria-label="Instagram" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d9d4ce] text-[#161616] transition-colors hover:border-[#161616]">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg>
              </a>
              <a href="https://www.facebook.com" aria-label="Facebook" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d9d4ce] text-[#161616] transition-colors hover:border-[#161616]">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.667 5H18V0h-3.889C10.5 0 9 1.5 9 4.667V8z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#161616]">Find vendors</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5a5a5a]">
              {CATEGORIES.map((c) => (
                <li key={c}><Link href={`/services?category=${encodeURIComponent(c)}`} className="hover:text-[#161616]">{c}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#161616]">For couples</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5a5a5a]">
              <li><Link href="/services" className="hover:text-[#161616]">Browse all services</Link></li>
              <li><Link href="/services?category=Wedding%20Venues" className="hover:text-[#161616]">Find a venue</Link></li>
              <li><Link href="/sign-up" className="hover:text-[#161616]">Create an account</Link></li>
              <li><Link href="/sign-in" className="hover:text-[#161616]">Track your bookings</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#161616]">For vendors</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5a5a5a]">
              <li><Link href="/sign-up" className="hover:text-[#161616]">List your business</Link></li>
              <li><Link href="/sign-in" className="hover:text-[#161616]">Vendor sign in</Link></li>
              <li><Link href="/dashboard/vendor" className="hover:text-[#161616]">Vendor dashboard</Link></li>
              <li><Link href="/#premium" className="hover:text-[#161616]">WedPlan Premium</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#161616]">Company</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5a5a5a]">
              <li><Link href="/" className="hover:text-[#161616]">About WedPlan</Link></li>
              <li><Link href="/services" className="hover:text-[#161616]">How it works</Link></li>
              <li><a href="mailto:hello@wedplan.com" className="hover:text-[#161616]">Contact us</a></li>
              <li><span className="text-[#5a5a5a]">New York, NY</span></li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#e8e4df] bg-white p-5">
            <p className="font-serif text-2xl leading-tight text-[#161616]">Are you a wedding vendor?</p>
            <p className="mt-2 text-sm leading-6 text-[#6b6b6b]">Reach couples planning weddings across New York and manage bookings in one place.</p>
            <Link href="/sign-up" className="mt-5 inline-flex h-10 items-center rounded-full bg-[#161616] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#333]">
              Get started
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-[#6b6b6b] sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p>© 2026 WedPlan. A New York wedding planning marketplace.</p>
            <p>123 Madison Avenue, Suite 12, New York, NY 10016 · <a className="underline underline-offset-2" href="mailto:hello@wedplan.com">hello@wedplan.com</a> · (555) 014-2026</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>Terms</span>
            <span>Privacy</span>
            <span>Cookies</span>
            <span>Do not sell my info</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
