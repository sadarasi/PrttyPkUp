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

/* ─── Hero Illustration (night drive scene) ─────────────────────────────── */

function NightDriveScene() {
  return (
    <svg
      viewBox="0 0 480 480"
      className="w-full h-auto"
      aria-hidden="true"
      role="img"
    >
      <defs>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#FBBF24" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="carBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5D0FE" />
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient id="window" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id="road" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#312E81" stopOpacity="0" />
          <stop offset="100%" stopColor="#312E81" stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="headlight" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background sky */}
      <rect width="480" height="480" rx="32" fill="#1E1B4B" />

      {/* Stars */}
      {[
        [60, 70], [110, 50], [180, 90], [260, 45], [340, 80], [410, 60],
        [40, 140], [220, 130], [370, 150], [430, 200], [80, 200], [150, 170],
        [300, 110], [60, 260], [400, 300],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 1.8 : 1} fill="#FDE68A" opacity={0.7 + (i % 3) * 0.1} />
      ))}

      {/* Moon glow + moon */}
      <circle cx="380" cy="110" r="90" fill="url(#moonGlow)" />
      <circle cx="380" cy="110" r="38" fill="#FEF3C7" />
      <circle cx="395" cy="100" r="38" fill="#1E1B4B" />

      {/* Distant city skyline */}
      <g opacity="0.55">
        <rect x="20" y="260" width="30" height="80" fill="#4C1D95" />
        <rect x="55" y="240" width="22" height="100" fill="#5B21B6" />
        <rect x="82" y="270" width="26" height="70" fill="#4C1D95" />
        <rect x="113" y="220" width="34" height="120" fill="#6D28D9" />
        <rect x="152" y="250" width="20" height="90" fill="#4C1D95" />
        <rect x="178" y="235" width="28" height="105" fill="#5B21B6" />
        <rect x="320" y="245" width="26" height="95" fill="#4C1D95" />
        <rect x="350" y="225" width="32" height="115" fill="#5B21B6" />
        <rect x="387" y="255" width="24" height="85" fill="#4C1D95" />
        <rect x="416" y="240" width="28" height="100" fill="#6D28D9" />
        {/* windows */}
        {Array.from({ length: 40 }).map((_, i) => {
          const x = 25 + (i % 20) * 22 + (i % 3) * 4;
          const y = 270 + Math.floor(i / 20) * 18;
          return <rect key={i} x={x} y={y} width="3" height="4" fill="#FBBF24" opacity={i % 2 ? 0.8 : 0.4} />;
        })}
      </g>

      {/* Road */}
      <rect x="0" y="340" width="480" height="140" fill="url(#road)" />
      <rect x="0" y="345" width="480" height="2" fill="#A78BFA" opacity="0.4" />
      {/* Road dashes */}
      {[40, 140, 240, 340, 440].map((x) => (
        <rect key={x} x={x} y={420} width="40" height="4" rx="2" fill="#A78BFA" opacity="0.5" />
      ))}

      {/* Headlight beam */}
      <ellipse cx="380" cy="395" rx="120" ry="30" fill="url(#headlight)" />

      {/* Car */}
      <g transform="translate(135, 295)">
        {/* shadow */}
        <ellipse cx="105" cy="115" rx="110" ry="8" fill="#000" opacity="0.35" />

        {/* Body lower */}
        <path
          d="M5 90 L20 60 Q30 45 50 42 L160 42 Q180 45 190 60 L205 90 L205 105 Q205 110 200 110 L10 110 Q5 110 5 105 Z"
          fill="url(#carBody)"
        />
        {/* Roof / cabin */}
        <path
          d="M45 42 L65 18 Q72 12 82 12 L130 12 Q140 12 147 18 L165 42 Z"
          fill="url(#carBody)"
        />
        {/* Windows */}
        <path
          d="M55 40 L72 22 Q76 19 82 19 L102 19 L102 40 Z"
          fill="url(#window)"
        />
        <path
          d="M108 19 L128 19 Q134 19 138 22 L155 40 L108 40 Z"
          fill="url(#window)"
        />
        {/* Window highlight */}
        <path d="M60 38 L74 24 L80 24 L66 38 Z" fill="#A78BFA" opacity="0.4" />

        {/* Door line */}
        <line x1="105" y1="42" x2="105" y2="90" stroke="#9333EA" strokeWidth="1.5" opacity="0.6" />
        {/* Door handle */}
        <rect x="80" y="68" width="14" height="3" rx="1.5" fill="#7E22CE" />
        <rect x="118" y="68" width="14" height="3" rx="1.5" fill="#7E22CE" />

        {/* Headlight */}
        <ellipse cx="198" cy="75" rx="6" ry="5" fill="#FEF9C3" />
        {/* Taillight */}
        <ellipse cx="12" cy="78" rx="5" ry="4" fill="#FCA5A5" />

        {/* Wheels */}
        <circle cx="50" cy="110" r="16" fill="#1E1B4B" />
        <circle cx="50" cy="110" r="9" fill="#312E81" />
        <circle cx="50" cy="110" r="4" fill="#A78BFA" />
        <circle cx="160" cy="110" r="16" fill="#1E1B4B" />
        <circle cx="160" cy="110" r="9" fill="#312E81" />
        <circle cx="160" cy="110" r="4" fill="#A78BFA" />
      </g>

      {/* Floating sparkles */}
      <g opacity="0.9">
        <path d="M70 350 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 z" fill="#FDE68A" opacity="0.6" />
        <path d="M420 380 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 z" fill="#FDE68A" opacity="0.5" />
      </g>
    </svg>
  );
}

/* ─── How-It-Works step illustrations ────────────────────────────────────── */

function StepCallIllustration() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-auto" aria-hidden="true">
      <defs>
        <linearGradient id="phoneGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
      </defs>
      <rect width="200" height="160" rx="20" fill="#F5F3FF" />
      {/* signal waves */}
      <path d="M55 60 Q40 80 55 100" stroke="#C4B5FD" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M45 50 Q25 80 45 110" stroke="#C4B5FD" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      <path d="M145 60 Q160 80 145 100" stroke="#C4B5FD" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M155 50 Q175 80 155 110" stroke="#C4B5FD" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
      {/* phone */}
      <rect x="75" y="35" width="50" height="90" rx="10" fill="url(#phoneGrad)" />
      <rect x="80" y="45" width="40" height="62" rx="3" fill="#1E1B4B" />
      <circle cx="100" cy="118" r="3" fill="#F5F3FF" />
      {/* call icon on screen */}
      <path
        d="M91 70 c0 7 4 14 8 18 c4 4 10 8 17 8 l0 -5 c-2 0 -4 -1 -6 -2 l-3 -2 l-3 3 c-4 -2 -7 -5 -9 -9 l3 -3 l-2 -3 c-1 -2 -2 -4 -2 -6 z"
        fill="#34D399"
      />
      {/* heart bubble */}
      <circle cx="155" cy="40" r="14" fill="#FBBF24" />
      <path d="M155 46 l-5 -5 c-2 -2 -2 -5 0 -7 c2 -1 4 -1 5 1 c1 -2 4 -2 5 -1 c2 2 2 5 0 7 z" fill="#fff" />
    </svg>
  );
}

function StepMatchIllustration() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-auto" aria-hidden="true">
      <rect width="200" height="160" rx="20" fill="#F5F3FF" />
      {/* connection line */}
      <path d="M50 80 Q100 30 150 80" stroke="#A78BFA" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
      {/* left avatar (rider) */}
      <circle cx="50" cy="80" r="26" fill="#FBCFE8" />
      <circle cx="50" cy="72" r="9" fill="#9D174D" />
      <path d="M32 95 Q50 82 68 95 L68 106 L32 106 Z" fill="#9D174D" />
      {/* right avatar (driver with hat) */}
      <circle cx="150" cy="80" r="26" fill="#DDD6FE" />
      <circle cx="150" cy="72" r="9" fill="#5B21B6" />
      <path d="M132 95 Q150 82 168 95 L168 106 L132 106 Z" fill="#5B21B6" />
      <rect x="140" y="63" width="20" height="3" rx="1" fill="#1E1B4B" />
      <rect x="143" y="58" width="14" height="6" rx="2" fill="#1E1B4B" />
      {/* checkmark badge between */}
      <circle cx="100" cy="50" r="13" fill="#34D399" />
      <path d="M94 50 l4 4 l8 -8" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* labels */}
      <text x="50" y="130" textAnchor="middle" fontSize="10" fill="#6D28D9" fontWeight="600">You</text>
      <text x="150" y="130" textAnchor="middle" fontSize="10" fill="#6D28D9" fontWeight="600">Verified</text>
    </svg>
  );
}

function StepRideIllustration() {
  return (
    <svg viewBox="0 0 200 160" className="w-full h-auto" aria-hidden="true">
      <rect width="200" height="160" rx="20" fill="#F5F3FF" />
      {/* map background */}
      <path d="M0 100 Q50 80 100 100 T200 100 L200 160 L0 160 Z" fill="#DDD6FE" />
      <path d="M0 120 Q60 100 120 120 T200 120" stroke="#A78BFA" strokeWidth="1.5" fill="none" />
      {/* route */}
      <path d="M30 130 Q70 80 100 90 Q130 100 170 50" stroke="#7C3AED" strokeWidth="3" strokeDasharray="5 4" fill="none" strokeLinecap="round" />
      {/* start pin */}
      <circle cx="30" cy="130" r="7" fill="#7C3AED" />
      <circle cx="30" cy="130" r="3" fill="#fff" />
      {/* end pin */}
      <path d="M170 50 c-7 0 -12 5 -12 12 c0 9 12 18 12 18 s12 -9 12 -18 c0 -7 -5 -12 -12 -12 z" fill="#EC4899" />
      <circle cx="170" cy="62" r="5" fill="#fff" />
      {/* mini car on route */}
      <g transform="translate(85,68) rotate(-15)">
        <rect x="-14" y="-6" width="28" height="12" rx="3" fill="#C084FC" />
        <rect x="-9" y="-10" width="18" height="6" rx="2" fill="#1E1B4B" />
        <circle cx="-8" cy="6" r="3" fill="#1E1B4B" />
        <circle cx="8" cy="6" r="3" fill="#1E1B4B" />
      </g>
      {/* sparkle */}
      <path d="M155 25 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 z" fill="#FBBF24" />
    </svg>
  );
}

/* ─── Coverage map illustration ──────────────────────────────────────────── */

function CoverageMap() {
  const cities = [
    { name: "Cincinnati", x: 180, y: 170, r: 9, primary: true },
    { name: "Covington", x: 175, y: 195, r: 6 },
    { name: "Newport", x: 195, y: 200, r: 6 },
    { name: "Florence", x: 150, y: 230, r: 6 },
    { name: "Mason", x: 230, y: 110, r: 6 },
    { name: "Hamilton", x: 120, y: 110, r: 6 },
    { name: "West Chester", x: 180, y: 105, r: 6 },
    { name: "Loveland", x: 250, y: 145, r: 6 },
  ];
  return (
    <svg viewBox="0 0 400 320" className="w-full h-auto" aria-hidden="true" role="img">
      <defs>
        <radialGradient id="coverage" cx="45%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
        </radialGradient>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#EDE9FE" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="400" height="320" rx="20" fill="#FAF5FF" />
      <rect width="400" height="320" rx="20" fill="url(#grid)" />

      {/* Ohio River - winding through */}
      <path
        d="M0 220 Q60 200 120 215 Q175 230 220 205 Q280 175 340 195 Q380 205 400 200"
        stroke="#7DD3FC"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M0 220 Q60 200 120 215 Q175 230 220 205 Q280 175 340 195 Q380 205 400 200"
        stroke="#0EA5E9"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        opacity="0.3"
      />

      {/* State border hint */}
      <path
        d="M40 50 Q100 40 200 55 Q300 70 360 60 L360 280 Q280 290 180 275 Q90 265 40 280 Z"
        stroke="#C4B5FD"
        strokeWidth="1.5"
        strokeDasharray="6 5"
        fill="none"
      />

      {/* Coverage zone */}
      <ellipse cx="185" cy="170" rx="140" ry="110" fill="url(#coverage)" />

      {/* Cities */}
      {cities.map((c) => (
        <g key={c.name}>
          {c.primary && (
            <>
              <circle cx={c.x} cy={c.y} r="22" fill="#7C3AED" opacity="0.15">
                <animate attributeName="r" values="14;28;14" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
              </circle>
            </>
          )}
          <circle cx={c.x} cy={c.y} r={c.r} fill={c.primary ? "#7C3AED" : "#A78BFA"} />
          <circle cx={c.x} cy={c.y} r={c.r - 3} fill="#fff" />
          <text
            x={c.x + c.r + 5}
            y={c.y + 4}
            fontSize={c.primary ? "12" : "10"}
            fontWeight={c.primary ? "700" : "500"}
            fill="#4C1D95"
          >
            {c.name}
          </text>
        </g>
      ))}

      {/* Compass */}
      <g transform="translate(355, 40)">
        <circle r="18" fill="#fff" stroke="#A78BFA" strokeWidth="1.5" />
        <path d="M0 -12 L4 0 L0 12 L-4 0 Z" fill="#7C3AED" />
        <text y="-22" textAnchor="middle" fontSize="8" fontWeight="700" fill="#4C1D95">N</text>
      </g>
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

      /* ── Reveal helper (defensive against strict-mode double-mount) ── */
      const reveal = (
        selector: string,
        from: gsap.TweenVars,
        triggerSelector: string,
        opts: gsap.TweenVars = {}
      ) => {
        const els = gsap.utils.toArray<HTMLElement>(selector);
        if (!els.length) return;
        gsap.set(els, from);
        gsap.to(els, {
          x: 0, y: 0, opacity: 1, scale: 1,
          duration: 0.8,
          ease: "power3.out",
          ...opts,
          scrollTrigger: {
            trigger: triggerSelector,
            start: "top 85%",
            once: true,
            ...(opts.scrollTrigger as object),
          },
        });
      };

      /* ── Stats ──────────────────────────────────────────────────────── */
      reveal("[data-gs='stat']", { y: 40, opacity: 0 }, "[data-section='stats']", {
        duration: 0.7, stagger: 0.12,
      });

      /* ── Services heading + cards ───────────────────────────────────── */
      reveal("[data-gs='services-heading']", { y: 30, opacity: 0 }, "[data-section='services']", {
        duration: 0.7,
      });
      reveal("[data-gs='service-card']", { y: 55, opacity: 0 }, "[data-section='services']", {
        duration: 0.85, stagger: 0.16,
      });

      /* ── How It Works ───────────────────────────────────────────────── */
      reveal("[data-gs='how-heading']", { y: 30, opacity: 0 }, "[data-section='how']", {
        duration: 0.7,
      });
      reveal("[data-gs='how-step']", { y: 50, opacity: 0 }, "[data-section='how']", {
        duration: 0.8, stagger: 0.15,
      });

      /* ── Coverage ───────────────────────────────────────────────────── */
      reveal("[data-gs='coverage-text']", { x: -40, opacity: 0 }, "[data-section='coverage']", {
        duration: 0.9,
      });
      reveal("[data-gs='coverage-map']", { x: 40, opacity: 0 }, "[data-section='coverage']", {
        duration: 0.9,
      });

      /* ── Testimonial ────────────────────────────────────────────────── */
      reveal("[data-gs='star']", { scale: 0, opacity: 0 }, "[data-section='testimonial']", {
        duration: 0.45, stagger: 0.07, ease: "back.out(1.7)",
      });
      reveal("[data-gs='quote']", { y: 35, opacity: 0 }, "[data-section='testimonial']", {
        duration: 0.9,
      });

      /* ── Newsletter ─────────────────────────────────────────────────── */
      reveal("[data-gs='newsletter']", { y: 30, opacity: 0 }, "[data-section='newsletter']", {
        duration: 0.8,
      });

      /* Refresh after layout / fonts settle */
      requestAnimationFrame(() => ScrollTrigger.refresh());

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

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm text-violet-200 text-xs font-semibold tracking-wider uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Now serving the Tristate
            </span>
            <h1
              ref={heroHeadingRef}
              className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
            >
              Safe Rides,
              <br />
              <span className="bg-gradient-to-r from-violet-200 via-fuchsia-200 to-amber-200 bg-clip-text text-transparent">
                Women Behind the Wheel.
              </span>
            </h1>

            <p
              ref={heroSubRef}
              className="text-lg sm:text-xl text-violet-200 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
            >
              Ladies, if you need a ride at 2 am, who would you want behind the wheel? PrttyPkUp pairs you with verified female drivers — anytime, anywhere across the Tristate.
            </p>

            <div
              ref={heroCtaRef}
              className="flex flex-col sm:flex-row items-center lg:items-start lg:justify-start justify-center gap-4 mb-10"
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
              Open 12 am – 12 pm daily · Midnight–5 am requires advance booking
            </div>
          </div>

          {/* Illustration */}
          <div data-gs="hero-illo" className="relative max-w-md lg:max-w-none mx-auto w-full">
            <div className="absolute -inset-4 bg-gradient-to-br from-fuchsia-400/20 via-violet-400/10 to-transparent rounded-[2rem] blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-black/30">
              <NightDriveScene />
            </div>
            {/* Floating badges */}
            <div className="absolute -left-4 sm:-left-8 top-8 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-[180px]">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <ShieldCheckIcon size={20} stroke="#059669" />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Verified</p>
                <p className="text-sm font-bold text-violet-900 leading-tight">100% Female Drivers</p>
              </div>
            </div>
            <div className="absolute -right-3 sm:-right-6 bottom-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 max-w-[170px]">
              <div className="flex -space-x-1.5">
                {["#EC4899", "#A78BFA", "#FBBF24"].map((c) => (
                  <div key={c} className="w-7 h-7 rounded-full border-2 border-white" style={{ background: c }} />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-0.5 mb-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} size={9} fill="#FBBF24" stroke="#FBBF24" />
                  ))}
                </div>
                <p className="text-[10px] text-gray-600 font-semibold leading-tight">Rated by 2,400+ riders</p>
              </div>
            </div>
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

      {/* ── How It Works ────────────────────────────────────────────────── */}
      <section data-section="how" className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-violet-100/60 blur-3xl pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-20 -right-20 w-72 h-72 rounded-full bg-fuchsia-100/60 blur-3xl pointer-events-none" aria-hidden="true" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-gs="how-heading" className="text-center mb-14">
            <p className="text-violet-600 text-xs font-bold tracking-widest uppercase mb-3">Simple. Safe. Reliable.</p>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-violet-950">
              How It Works
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Three steps from booking to belted-in. No app downloads required.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* connector line */}
            <div className="hidden md:block absolute top-[88px] left-[16%] right-[16%] h-0.5 border-t-2 border-dashed border-violet-200 pointer-events-none" aria-hidden="true" />

            {[
              { n: "01", title: "Call or Book", body: "Dial us or schedule online. Late-night rides (12 am–5 am) need an advance booking.", illo: <StepCallIllustration /> },
              { n: "02", title: "Get Matched", body: "We pair you with a verified, background-checked female driver near you.", illo: <StepMatchIllustration /> },
              { n: "03", title: "Ride Safe", body: "Track your driver, share trip details with loved ones, arrive worry-free.", illo: <StepRideIllustration /> },
            ].map(({ n, title, body, illo }) => (
              <div
                key={n}
                data-gs="how-step"
                className="relative bg-white rounded-3xl border border-violet-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative z-10">{illo}</div>
                <div className="absolute -top-4 left-6 w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-playfair font-bold text-lg flex items-center justify-center shadow-lg shadow-violet-500/40 z-20">
                  {n}
                </div>
                <h3 className="font-playfair text-xl font-bold text-violet-950 mt-5 mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Coverage / Fleet ────────────────────────────────────────────── */}
      <section data-section="coverage" className="relative py-20 lg:py-28 bg-gradient-to-b from-violet-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div data-gs="coverage-text">
            <p className="text-violet-600 text-xs font-bold tracking-widest uppercase mb-3">Tristate Coverage</p>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-violet-950 mb-5 leading-tight">
              We&apos;ve got the<br />Tristate covered.
            </h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-md">
              From downtown Cincinnati to Northern Kentucky and the Ohio suburbs, our drivers operate across every major corridor — day or night.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                "Cincinnati · Mason · Hamilton · Loveland",
                "Covington · Newport · Florence (KY)",
                "West Chester · Blue Ash · Norwood",
                "Airport pickups (CVG) by request",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-gray-700">
                  <span className="mt-1 w-5 h-5 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center flex-shrink-0">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span className="text-sm leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-3 max-w-md">
              {[
                { v: "30+", l: "Cities served" },
                { v: "2.4k", l: "Happy riders" },
                { v: "24/7", l: "Dispatch" },
              ].map(({ v, l }) => (
                <div key={l} className="rounded-2xl bg-white border border-violet-100 px-4 py-3 text-center shadow-sm">
                  <p className="font-playfair text-2xl font-bold text-violet-800">{v}</p>
                  <p className="text-[11px] text-gray-500 uppercase tracking-wider mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-gs="coverage-map" className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-violet-300/30 to-fuchsia-300/20 rounded-[2rem] blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] overflow-hidden ring-1 ring-violet-200/60 shadow-xl bg-white p-4">
              <CoverageMap />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-violet-900 text-white rounded-2xl px-5 py-3 shadow-2xl shadow-violet-900/30">
              <p className="text-[10px] uppercase tracking-wider text-violet-300 font-semibold">Avg. arrival</p>
              <p className="font-playfair text-xl font-bold">8 minutes</p>
            </div>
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
