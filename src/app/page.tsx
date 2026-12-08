"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getApiBaseUrl } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, MapPin, Search, Star, CheckCircle2, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import { Service, CategoryItem } from "@/types";

const CATEGORY_IMAGES: Record<string, string> = {
  "Wedding Venues": "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
  "Photography & Videography": "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
  "Decoration & Florist": "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
  "Catering Services": "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
  "Makeup & Styling": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
  "Wedding Fashion": "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=80",
};

const TESTIMONIALS = [
  { quote: "We found our venue, photographer, and florist in one weekend. WedPlan made planning feel calm instead of chaotic.", name: "Emma & James", location: "Brooklyn, NY" },
  { quote: "The booking requests were simple and the vendor profiles felt trustworthy. It saved us weeks of back-and-forth.", name: "Sofia & Daniel", location: "Manhattan, NY" },
  { quote: "As a Hudson Valley couple, we loved seeing local vendors with real details and clear pricing.", name: "Maya & Ryan", location: "Hudson Valley, NY" },
];

function ServiceCard({ service }: { service: Service }) {
  const rating = service.rating || 4.9;
  const reviews = service.reviewCount || 24;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-[#e8e4df] bg-white transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
      <Link href={`/services/${service._id}`} className="relative aspect-[4/3] overflow-hidden bg-[#f3f1ee]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.images?.[0] || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"}
          alt={service.serviceName}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#161616] shadow-sm">
          {service.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-1 text-[13px] text-[#161616]">
          <Star className="h-3.5 w-3.5 fill-[#161616] text-[#161616]" />
          <span className="font-medium">{rating.toFixed(1)}</span>
          <span className="text-[#6b6b6b]">({reviews})</span>
          {service.vendor?.subscriptionPlan === "premium" && (
            <span className="ml-auto rounded-full bg-[#fbeaf1] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">Premium</span>
          )}
        </div>
        <h3 className="mt-2 line-clamp-1 text-[17px] font-semibold leading-snug text-[#161616]">
          <Link href={`/services/${service._id}`} className="hover:underline decoration-[#c9c4be] underline-offset-4">{service.serviceName}</Link>
        </h3>
        <p className="mt-1 text-sm text-[#6b6b6b]">
          {service.vendor?.businessName || service.vendor?.name || "WedPlan Vendor"}
        </p>
        <div className="mt-3 flex items-center gap-1.5 text-sm text-[#6b6b6b]">
          <MapPin className="h-3.5 w-3.5" />
          <span className="truncate">{service.location}</span>
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-[#efeae6] pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#6b6b6b]">From</p>
            <p className="text-lg font-semibold text-[#161616]">${service.price.toLocaleString()}</p>
          </div>
          <Link href={`/services/${service._id}`} className="text-sm font-semibold text-[#161616] underline decoration-[#c9c4be] underline-offset-4 hover:decoration-[#161616]">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const router = useRouter();
  const [featured, setFeatured] = useState<Service[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("New York, NY");

  useEffect(() => {
    const api = getApiBaseUrl();
    async function load() {
      try {
        const [sRes, cRes] = await Promise.all([
          fetch(`${api}/services/featured`),
          fetch(`${api}/categories`),
        ]);
        if (sRes.ok) { const d = await sRes.json(); setFeatured(d.services || []); }
        if (cRes.ok) { const d = await cRes.json(); setCategories(d.categories || []); }
      } catch { /* keep graceful empty states */ }
    }
    load();
  }, []);

  const totalServices = categories.reduce((sum, c) => sum + (c.count || 0), 0);
  const venueServices = featured.filter((s) => s.category === "Wedding Venues").slice(0, 4);
  const venueFallback = venueServices.length > 0 ? venueServices : featured.slice(0, 4);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (location.trim()) params.set("location", location.trim());
    router.push(`/services${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-white text-[#161616]">
      <div className="bg-[#fbeaf1] px-4 py-2.5 text-center text-[13px] text-[#5a1f3a]">
        <span className="font-medium">Now booking 2026â€“2027 weddings across New York.</span>{" "}
        <Link href="/services" className="underline underline-offset-2">Explore vendors</Link>
      </div>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="border-b border-[#e8e4df]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:py-14">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-xl pb-2 lg:pb-10">
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">New Yorkâ€™s wedding marketplace</p>
              <h1 className="mt-5 font-serif text-[3.2rem] leading-[0.95] tracking-[-0.04em] text-[#161616] sm:text-[4.2rem] lg:text-[5rem]">
                Plan the day
                <span className="block">you&apos;ll never</span>
                <span className="block text-primary">forget.</span>
              </h1>
              <p className="mt-6 max-w-lg text-[17px] leading-7 text-[#4a4a4a]">
                Find trusted venues and wedding vendors across New York City, Brooklyn, and the Hudson Valley. Compare services, send booking requests, and plan with confidence.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/services" className="inline-flex h-12 items-center justify-center rounded-full bg-[#161616] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#333]">
                  Find vendors
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-full border border-[#161616] px-7 text-sm font-semibold text-[#161616] transition-colors hover:bg-[#161616] hover:text-white">
                  Start planning
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5a5a5a]">
                <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" />Verified vendor profiles</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" />Direct booking requests</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
              <div className="overflow-hidden rounded-[10px] bg-[#f3f1ee]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1600&q=80"
                  alt="A couple walking together after their New York wedding ceremony"
                  className="h-[420px] w-full object-cover sm:h-[520px] lg:h-[680px]"
                />
              </div>
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-3 rounded-[10px] bg-white/95 p-4 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur sm:right-auto sm:w-[340px]">
                <div>
                  <p className="font-serif text-2xl text-[#161616]">{totalServices > 0 ? `${totalServices}+` : "40+"}</p>
                  <p className="mt-1 text-[11px] leading-4 text-[#6b6b6b]">curated services</p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#161616]">{categories.length > 0 ? "6" : "6"}</p>
                  <p className="mt-1 text-[11px] leading-4 text-[#6b6b6b]">vendor categories</p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#161616]">NYC</p>
                  <p className="mt-1 text-[11px] leading-4 text-[#6b6b6b]">& Hudson Valley</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Planning tools / value cards */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">Everything in one place</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[#161616] sm:text-5xl">Free wedding planning tools, built around real vendors.</h2>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <Link href="/services" className="group relative overflow-hidden rounded-[10px] bg-[#f3f1ee] lg:col-span-4 lg:row-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1200&q=80" alt="Wedding venue setup in New York" className="h-full min-h-[320px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-6 text-white">
                <p className="text-sm font-medium text-white/85">Vendor marketplace</p>
                <h3 className="mt-2 font-serif text-3xl leading-tight">Find your New York wedding team.</h3>
                <span className="mt-4 inline-flex items-center text-sm font-semibold">Browse services <ArrowRight className="ml-2 h-4 w-4" /></span>
              </div>
            </Link>
            <div className="rounded-[10px] border border-[#e8e4df] bg-[#fbfaf8] p-6 lg:col-span-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fbeaf1] text-primary"><HeartHandshake className="h-5 w-5" /></div>
              <h3 className="mt-5 text-xl font-semibold text-[#161616]">Send booking requests</h3>
              <p className="mt-2 text-sm leading-6 text-[#6b6b6b]">Choose a service, share your date and location, and message the vendor directly from WedPlan.</p>
              <Link href="/services" className="mt-5 inline-flex text-sm font-semibold text-[#161616] underline decoration-[#c9c4be] underline-offset-4">See how it works</Link>
            </div>
            <div className="rounded-[10px] border border-[#e8e4df] bg-[#fbfaf8] p-6 lg:col-span-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fbeaf1] text-primary"><ShieldCheck className="h-5 w-5" /></div>
              <h3 className="mt-5 text-xl font-semibold text-[#161616]">Reviewed by WedPlan admins</h3>
              <p className="mt-2 text-sm leading-6 text-[#6b6b6b]">Services go live after review, so couples browse active listings from real vendor accounts.</p>
              <Link href="/sign-up" className="mt-5 inline-flex text-sm font-semibold text-[#161616] underline decoration-[#c9c4be] underline-offset-4">Create your account</Link>
            </div>
            <div className="rounded-[10px] border border-[#e8e4df] bg-white p-6 lg:col-span-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-primary">For vendors</p>
                  <h3 className="mt-3 font-serif text-3xl leading-tight text-[#161616]">Grow your wedding business in New York.</h3>
                  <p className="mt-3 text-sm leading-6 text-[#6b6b6b]">List your services, receive booking requests, and upgrade to Premium when you&apos;re ready for unlimited listings.</p>
                </div>
                <Link href="/sign-up" className="inline-flex h-11 shrink-0 items-center justify-center rounded-full border border-[#161616] px-6 text-sm font-semibold text-[#161616] hover:bg-[#161616] hover:text-white">
                  Become a vendor
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Vendor search band */}
        <section className="border-y border-[#e8e4df] bg-[#f7f5f2]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">Build your team</p>
                <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[#161616] sm:text-5xl">Find the right people for your day.</h2>
                <p className="mt-4 max-w-md text-[16px] leading-7 text-[#5a5a5a]">Search by service name and location to discover venues, photographers, florists, and more.</p>
              </div>
              <form onSubmit={onSearch} className="grid gap-3 rounded-[10px] border border-[#e8e4df] bg-white p-3 sm:grid-cols-[1fr_1fr_auto]">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#6b6b6b]">Service or vendor</span>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8580]" />
                    <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Photographer, venue, florist..." className="h-11 rounded-md border-[#d9d4ce] bg-white pl-9 shadow-none focus-visible:ring-primary" />
                  </div>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#6b6b6b]">Location</span>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8580]" />
                    <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="New York, NY" className="h-11 rounded-md border-[#d9d4ce] bg-white pl-9 shadow-none focus-visible:ring-primary" />
                  </div>
                </label>
                <div className="flex items-end">
                  <Button type="submit" className="h-11 w-full rounded-full bg-[#161616] px-7 text-sm font-semibold text-white hover:bg-[#333] sm:w-auto">Search</Button>
                </div>
              </form>
            </div>
          </div>
        </section>
        {/* Categories */}
        <section id="categories" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">Browse by category</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[#161616] sm:text-5xl">Every vendor, one marketplace.</h2>
            </div>
            <Link href="/services" className="inline-flex items-center text-sm font-semibold text-[#161616] underline decoration-[#c9c4be] underline-offset-4 hover:decoration-[#161616]">
              View all services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(categories.length ? categories : [
              { name: "Wedding Venues", count: 0 }, { name: "Photography & Videography", count: 0 }, { name: "Decoration & Florist", count: 0 },
              { name: "Catering Services", count: 0 }, { name: "Makeup & Styling", count: 0 }, { name: "Wedding Fashion", count: 0 },
            ]).map((cat) => (
              <Link key={cat.name} href={`/services?category=${encodeURIComponent(cat.name)}`} className="group relative overflow-hidden rounded-[10px] bg-[#f3f1ee]">
                <div className="aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={CATEGORY_IMAGES[cat.name] || CATEGORY_IMAGES["Wedding Venues"]} alt={cat.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/80">{cat.count > 0 ? `${cat.count} services` : "Explore"}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-0.02em]">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Venues / featured gallery */}
        <section className="border-y border-[#e8e4df] bg-[#fbfaf8]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">Find your venue</p>
                <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[#161616] sm:text-5xl">Spaces worth falling for.</h2>
                <p className="mt-5 max-w-md text-[16px] leading-7 text-[#5a5a5a]">
                  From Manhattan rooftops to Hudson Valley estates, discover venues that match your style, guest list, and budget.
                </p>
                <Link href="/services?category=Wedding%20Venues" className="mt-8 inline-flex h-11 items-center rounded-full border border-[#161616] px-6 text-sm font-semibold text-[#161616] hover:bg-[#161616] hover:text-white">
                  Explore venues
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {venueFallback.length > 0 ? venueFallback.map((s) => (
                  <Link key={s._id} href={`/services/${s._id}`} className="group overflow-hidden rounded-[10px] border border-[#e8e4df] bg-white">
                    <div className="aspect-[4/3] overflow-hidden bg-[#f3f1ee]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.images?.[0] || CATEGORY_IMAGES["Wedding Venues"]} alt={s.serviceName} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[#6b6b6b]">{s.location}</p>
                      <h3 className="mt-1 font-semibold text-[#161616]">{s.serviceName}</h3>
                      <p className="mt-2 text-sm text-[#6b6b6b]">From ${s.price.toLocaleString()}</p>
                    </div>
                  </Link>
                )) : (
                  <div className="rounded-[10px] border border-dashed border-[#d9d4ce] bg-white p-10 text-center text-sm text-[#6b6b6b] sm:col-span-2">
                    Venues are being added. <Link href="/services" className="underline">Browse all services</Link>.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* New in NY / featured services */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">New in New York</p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[#161616] sm:text-5xl">Fresh picks from local vendors.</h2>
            </div>
            <Link href="/services" className="inline-flex items-center text-sm font-semibold text-[#161616] underline decoration-[#c9c4be] underline-offset-4 hover:decoration-[#161616]">
              Browse all <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          {featured.length === 0 ? (
            <div className="mt-10 rounded-[10px] border border-dashed border-[#d9d4ce] bg-[#fbfaf8] p-12 text-center">
              <p className="font-serif text-2xl text-[#161616]">Services are on the way</p>
              <p className="mt-2 text-sm text-[#6b6b6b]">Check back soon or browse the catalog.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.slice(0, 6).map((service) => <ServiceCard key={service._id} service={service} />)}
            </div>
          )}
        </section>

        {/* Dark promo / premium */}
        <section id="premium" className="bg-[#161616] text-white">
          <div className="mx-auto grid max-w-[1440px] gap-0 lg:grid-cols-2">
            <div className="border-b border-white/10 px-5 py-14 sm:px-8 sm:py-16 lg:border-b-0 lg:border-r">
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-white/60">WedPlan for vendors</p>
              <h2 className="mt-4 max-w-lg font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl">More visibility. More bookings.</h2>
              <p className="mt-5 max-w-md text-base leading-7 text-white/72">List your services, receive requests from New York couples, and upgrade to Premium for unlimited active listings.</p>
              <Link href="/sign-up" className="mt-8 inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-[#161616] hover:bg-[#f3f1ee]">List your business</Link>
            </div>
            <div className="px-5 py-14 sm:px-8 sm:py-16">
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-white/60">Why couples trust WedPlan</p>
              <ul className="mt-8 space-y-5">
                {[
                  ["Curated local vendors", "Real businesses serving New York City and the surrounding area."],
                  ["Clear pricing", "See starting prices before you send a request."],
                  ["Simple booking requests", "Share your date, location, and details in one place."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-4">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#f2a7c2]" />
                    <div>
                      <p className="font-semibold text-white">{t}</p>
                      <p className="mt-1 text-sm leading-6 text-white/68">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Editorial image band */}
        <section className="relative">
          <div className="h-[420px] sm:h-[520px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1800&q=80" alt="Wedding table setting with florals" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14">
              <p className="max-w-xl font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl">Made for New York weddings, big and small.</p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#6b6b6b]">Loved by couples</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-[-0.03em] text-[#161616] sm:text-5xl">Real planning, less stress.</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-[10px] border border-[#e8e4df] bg-[#fbfaf8] p-6">
                <div className="flex gap-1 text-[#161616]">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-[#161616]" />)}</div>
                <blockquote className="mt-5 text-[16px] leading-7 text-[#3f3f3f]">â€œ{t.quote}â€</blockquote>
                <figcaption className="mt-6 text-sm text-[#6b6b6b]">
                  <span className="font-semibold text-[#161616]">{t.name}</span> Â· {t.location}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Magenta CTA */}
        <section className="bg-primary px-5 py-14 text-white sm:px-8 sm:py-16">
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="max-w-3xl font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl">Your New York wedding, beautifully planned.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/82">Create a free WedPlan account to save vendors, send booking requests, and track every step.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-[#161616] hover:bg-[#f7f5f2]">Sign up free</Link>
              <Link href="/services" className="inline-flex h-12 items-center justify-center rounded-full border border-white/70 px-7 text-sm font-semibold text-white hover:bg-white/10">Browse vendors</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


