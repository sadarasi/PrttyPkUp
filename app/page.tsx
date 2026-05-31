"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ─── Inline SVG Icons ──────────────────────────────────────────────────── */

function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.39 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.8a16 16 0 0 0 6.3 6.3l.95-.95a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7a2 2 0 0 1 1.72 2.02z" />
    </svg>
  );
}

function ChevronDownIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ShieldCheckIcon({ size = 22, stroke = "white" }: { size?: number; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function CalendarIcon({ size = 22, stroke = "white" }: { size?: number; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function StarIcon({ size = 22, fill = "white", stroke = "white" }: { size?: number; fill?: string; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth="0.5" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function MapIcon({ size = 22, stroke = "white" }: { size?: number; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

function MoonIcon({ size = 26, stroke = "#C4B5FD" }: { size?: number; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function CarIcon({ size = 26, stroke = "#C4B5FD" }: { size?: number; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 17H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h11l4 4v4a2 2 0 0 1-2 2z" />
      <circle cx="7.5" cy="17.5" r="2.5" />
      <circle cx="16.5" cy="17.5" r="2.5" />
    </svg>
  );
}

function ClockIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function MapPinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function HeartIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.98a8.28 8.28 0 0 0 4.86 1.56V7.09a4.85 4.85 0 0 1-1.09-.4z" />
    </svg>
  );
}

/* ─── Data ──────────────────────────────────────────────────────────────── */

const stats = [
  { label: "Female Drivers Only", icon: <ShieldCheckIcon /> },
  { label: "Est. 2021",           icon: <CalendarIcon /> },
  { label: "5-Star Rated",        icon: <StarIcon /> },
  { label: "Tristate Coverage",   icon: <MapIcon /> },
];

const services = [
  {
    title: "Female Drivers Only",
    description: "Every driver is a verified woman. Your safety isn't a feature — it's our foundation.",
    icon: <ShieldCheckIcon size={26} stroke="#C4B5FD" />,
  },
  {
    title: "Advance Night Bookings",
    description: "Secure your midnight–5 am ride in advance. Never be left stranded after a late night out.",
    icon: <MoonIcon />,
  },
  {
    title: "Event Transportation",
    description: "Professional rides for any occasion — nights out, events, or wherever life takes you.",
    icon: <CarIcon />,
  },
];

const socialLinks = [
  { label: "Facebook",  icon: <FacebookIcon /> },
  { label: "Instagram", icon: <InstagramIcon /> },
  { label: "LinkedIn",  icon: <LinkedInIcon /> },
  { label: "TikTok",   icon: <TikTokIcon /> },
];

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function Home() {
  const [email, setEmail]         = useState("");
  const [subscribed, setSubscribed] = useState(false);

  /* Refs for hero entrance (pinpoint targets) */
  const containerRef    = useRef<HTMLDivElement>(null);
  const navRef          = useRef<HTMLElement>(null);
  const heroHeadingRef  = useRef<HTMLHeadingElement>(null);
  const heroSubRef      = useRef<HTMLParagraphElement>(null);
  const heroCtaRef      = useRef<HTMLDivElement>(null);
  const heroHoursRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {

      /* ── Hero entrance timeline ─────────────────────────────────────── */
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(navRef.current, { y: -64, opacity: 0, duration: 0.7 })
        .from(heroHeadingRef.current, { y: 55, opacity: 0, duration: 1 }, "-=0.4")
        .from(heroSubRef.current,     { y: 35, opacity: 0, duration: 0.8 }, "-=0.65")
        .from(
          Array.from(heroCtaRef.current?.children ?? []),
          { y: 25, opacity: 0, duration: 0.7, stagger: 0.13 },
          "-=0.55"
        )
        .from(heroHoursRef.current, { y: 18, opacity: 0, duration: 0.6 }, "-=0.45");

      /* ── Stats ──────────────────────────────────────────────────────── */
      gsap.from("[data-gs='stat']", {
        y: 40, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: "[data-section='stats']", start: "top 82%" },
      });

      /* ── Services heading + cards ───────────────────────────────────── */
      gsap.from("[data-gs='services-heading']", {
        y: 30, opacity: 0, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: "[data-section='services']", start: "top 78%" },
      });

      gsap.from("[data-gs='service-card']", {
        y: 55, opacity: 0, duration: 0.85, stagger: 0.16, ease: "power3.out",
        scrollTrigger: { trigger: "[data-section='services']", start: "top 72%" },
      });

      /* ── Testimonial ────────────────────────────────────────────────── */
      gsap.from("[data-gs='star']", {
        scale: 0, opacity: 0, duration: 0.45, stagger: 0.07, ease: "back.out(1.7)",
        scrollTrigger: { trigger: "[data-section='testimonial']", start: "top 82%" },
      });
      gsap.from("[data-gs='quote']", {
        y: 35, opacity: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: "[data-section='testimonial']", start: "top 78%" },
      });

      /* ── Newsletter ─────────────────────────────────────────────────── */
      gsap.from("[data-gs='newsletter']", {
        y: 30, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: "[data-section='newsletter']", start: "top 82%" },
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <div ref={containerRef} className="flex flex-col min-h-dvh bg-white">

      {/* ── Navbar ──────────────────────────────────────────────────────── */}
      <nav
        ref={navRef}
        className="nav-scroll-shadow fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-white/92 border-b border-violet-100"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <a
            href="#"
            className="font-playfair text-2xl font-bold text-violet-800 tracking-tight focus:outline-none focus:underline"
            aria-label="PrttyPkUp — home"
          >
            PrttyPkUp
          </a>

          <div className="hidden sm:flex items-center gap-8">
            {["Services", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-600 hover:text-violet-700 transition-colors focus:outline-none focus:underline"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="tel:5133321766"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 sm:px-5 rounded-full bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800 active:bg-violet-900 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            <PhoneIcon size={15} />
            <span className="hidden sm:inline">Book Now</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-dvh flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-violet-800 to-violet-500" />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.55) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        {/* Decorative blobs */}
        <div className="absolute -top-10 right-0 sm:right-16 w-64 sm:w-[32rem] h-64 sm:h-[32rem] rounded-full bg-violet-400/20 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-56 sm:w-96 h-56 sm:h-96 rounded-full bg-purple-300/15 blur-3xl pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 text-center">
          <h1
            ref={heroHeadingRef}
            className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            Safe Transportation
            <br className="hidden sm:block" />
            {" "}Services You Can Trust
          </h1>

          <p
            ref={heroSubRef}
            className="text-lg sm:text-xl lg:text-2xl text-violet-200 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            Ladies, if you need a ride at 2am, who would you want behind the wheel?
          </p>

          <div
            ref={heroCtaRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a
              href="tel:5133321766"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto min-h-[56px] px-8 rounded-full bg-white text-violet-800 font-bold text-base hover:bg-violet-50 hover:scale-105 active:scale-100 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-white/50 shadow-xl shadow-black/20"
            >
              <PhoneIcon />
              Book a Driver — (513) 332-1766
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-1.5 text-violet-200 font-medium hover:text-white transition-colors underline underline-offset-4 text-sm"
            >
              Learn More
              <ChevronDownIcon size={16} />
            </a>
          </div>

          <div
            ref={heroHoursRef}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-violet-200 text-xs sm:text-sm"
          >
            <ClockIcon size={13} />
            Open 12:00 am – 12:00 pm daily · Midnight–5 am requires advance booking
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40 text-white" aria-hidden="true">
          <ChevronDownIcon size={28} />
        </div>
      </section>

      {/* ── Trust Stats Bar ─────────────────────────────────────────────── */}
      <section id="about" data-section="stats" className="bg-violet-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {stats.map(({ label, icon }) => (
              <div key={label} data-gs="stat" className="flex flex-col items-center gap-3">
                <div className="w-[52px] h-[52px] rounded-full bg-violet-600/50 border border-violet-500/30 flex items-center justify-center">
                  {icon}
                </div>
                <p className="text-white font-semibold text-sm sm:text-base leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────────────────── */}
      <section id="services" data-section="services" className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950 to-purple-900" />
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-purple-400/10 blur-3xl pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-gs="services-heading" className="text-center mb-14">
            <p className="text-violet-400 text-xs font-bold tracking-widest uppercase mb-3">
              What We Offer
            </p>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Our Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {services.map(({ title, description, icon }) => (
              <div
                key={title}
                data-gs="service-card"
                className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/8 to-white/4 backdrop-blur-md p-8 flex flex-col gap-5 hover:from-white/12 hover:to-white/8 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 cursor-default"
              >
                <div className="w-14 h-14 rounded-xl bg-violet-500/20 border border-violet-400/20 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500/30 transition-colors duration-300">
                  {icon}
                </div>
                <div>
                  <h3 className="font-playfair text-xl font-bold text-white mb-2">{title}</h3>
                  <p className="text-violet-200/80 leading-relaxed text-sm">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonial ─────────────────────────────────────────────────── */}
      <section data-section="testimonial" className="bg-violet-50 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center">
          <div className="flex justify-center gap-1 mb-8" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} data-gs="star" className="inline-flex">
                <StarIcon size={22} fill="#7C3AED" stroke="#7C3AED" />
              </span>
            ))}
          </div>

          <blockquote data-gs="quote">
            <p className="font-playfair text-2xl sm:text-3xl lg:text-4xl text-violet-900 leading-relaxed font-medium italic mb-8">
              &ldquo;Punctual, professional, clean vehicles — I finally feel safe
              getting home after a night out.&rdquo;
            </p>
            <footer className="text-violet-500 font-semibold text-sm tracking-widest uppercase">
              Verified Rider · Cincinnati, OH
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ── Newsletter ──────────────────────────────────────────────────── */}
      <section id="contact" data-section="newsletter" className="bg-white py-20 lg:py-28 border-t border-violet-100">
        <div data-gs="newsletter" className="max-w-xl mx-auto px-4 sm:px-8 text-center">
          <p className="text-violet-600 text-xs font-bold tracking-widest uppercase mb-4">
            Stay Connected
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-violet-950 mb-4">
            Get 10% Off Your First Ride
          </h2>
          <p className="text-gray-500 text-base leading-relaxed mb-8">
            Subscribe to our newsletter and receive an exclusive discount code for your first booking.
          </p>

          {subscribed ? (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2.5 px-6 py-4 rounded-full bg-violet-50 border border-violet-200 text-violet-700 font-semibold text-sm"
            >
              <CheckIcon />
              You&apos;re subscribed! Check your inbox.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                autoComplete="email"
                className="flex-1 min-h-[48px] px-5 rounded-full border border-violet-200 bg-violet-50/60 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="min-h-[48px] px-7 rounded-full bg-violet-700 text-white font-semibold text-sm hover:bg-violet-800 active:bg-violet-900 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="bg-violet-950 text-violet-300 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-12">

            <div>
              <p className="font-playfair text-2xl font-bold text-white mb-3">PrttyPkUp</p>
              <p className="text-sm leading-relaxed text-violet-400 max-w-xs">
                Safe transportation exclusively for women. Serving Cincinnati and the Tristate area since 2021.
              </p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-5 text-xs tracking-widest uppercase">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="tel:5133321766" className="flex items-center gap-2.5 hover:text-white transition-colors focus:outline-none focus:underline">
                    <PhoneIcon size={14} />
                    (513) 332-1766
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPinIcon />
                  Cincinnati, Ohio 45206
                </li>
                <li className="flex items-center gap-2.5">
                  <ClockIcon />
                  Open 12:00 am – 12:00 pm
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-5 text-xs tracking-widest uppercase">Follow Us</h3>
              <div className="flex gap-3 mb-8" aria-label="Social media links">
                {socialLinks.map(({ label, icon }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-violet-800 border border-violet-700 flex items-center justify-center hover:bg-violet-700 hover:border-violet-600 active:bg-violet-600 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400"
                  >
                    {icon}
                  </a>
                ))}
              </div>

              <div className="rounded-xl border border-violet-800 bg-violet-900/50 p-4">
                <p className="text-violet-400 text-xs mb-2">Support our mission</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-violet-300 transition-colors focus:outline-none focus:underline"
                >
                  <HeartIcon />
                  Donate $50 to support women&apos;s safety
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-violet-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-violet-600">
            <p>© {new Date().getFullYear()} PrttyPkUp. All rights reserved.</p>
            <p>Cincinnati, Ohio · Women&apos;s Safety First</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
