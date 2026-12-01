"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  X,
} from "lucide-react";

// ============================================================================
// Certification Types & Data
// ============================================================================
export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  category: string;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
  description: string;
  skills: string[];
  /** Drop in a real certificate image path under /images/certifications/... */
  image?: string;
  verifyUrl?: string;
}

const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "full-stack-engineering",
    title: "Full-Stack Web Engineering",
    issuer: "Meta · Coursera",
    date: "2025",
    credentialId: "FSW-2025-8841",
    category: "Full-Stack",
    accentFrom: "#0ea5e9",
    accentTo: "#1d4ed8",
    badgeColor: "#38bdf8",
    description:
      "End-to-end architecture covering React, Next.js, TypeScript, RESTful APIs, relational data modeling, and production deployment pipelines.",
    skills: ["React", "Next.js", "TypeScript", "REST APIs"],
  },
  {
    id: "solutions-architecture",
    title: "Solutions Architecture",
    issuer: "AWS Training & Certification",
    date: "2025",
    credentialId: "AWS-SA-9032",
    category: "Cloud & Architecture",
    accentFrom: "#38bdf8",
    accentTo: "#0284c7",
    badgeColor: "#7dd3fc",
    description:
      "Designing resilient, scalable, high-availability cloud infrastructures, S3 object storage pipelines, and secure multi-tier enterprise deployments.",
    skills: ["AWS S3", "Cloud Architecture", "Scalability", "Security"],
  },
  {
    id: "backend-api-architecture",
    title: "Enterprise Backend & APIs",
    issuer: "Laravel & Node.js Track",
    date: "2024",
    credentialId: "API-2024-5120",
    category: "Backend",
    accentFrom: "#2563eb",
    accentTo: "#1e40af",
    badgeColor: "#60a5fa",
    description:
      "Production REST API design with Laravel, Express, RBAC authorization, OAuth 2.0 / JWT security, webhook orchestration, and Swagger / OpenAPI 3.",
    skills: ["Laravel", "Node.js", "Express 5", "OpenAPI 3"],
  },
  {
    id: "database-engineering",
    title: "Database Design & SQL BI",
    issuer: "Oracle · MySQL Track",
    date: "2024",
    credentialId: "SQL-2024-4419",
    category: "Data & BI",
    accentFrom: "#0284c7",
    accentTo: "#0f766e",
    badgeColor: "#38bdf8",
    description:
      "Advanced relational schema architecture, complex query optimization, indexing strategies, transactional integrity, and dynamic BI reporting engines.",
    skills: ["MySQL", "Query Tuning", "Sequelize / Eloquent", "BI Analytics"],
  },
  {
    id: "ai-engineering",
    title: "Applied AI & LLM Integration",
    issuer: "DeepLearning.AI",
    date: "2025",
    credentialId: "AI-2025-7721",
    category: "AI Systems",
    accentFrom: "#3b82f6",
    accentTo: "#4f46e5",
    badgeColor: "#818cf8",
    description:
      "Integrating production LLM APIs into enterprise ERP and BI platforms for natural-language SQL generation, chart synthesis, and guided workflow copilots.",
    skills: ["LLM APIs", "Prompt Engineering", "NL-to-SQL", "AI Workflows"],
  },
  {
    id: "ui-ux-systems",
    title: "UI/UX & Design Systems",
    issuer: "Google · Coursera",
    date: "2024",
    credentialId: "UX-2024-3198",
    category: "Design",
    accentFrom: "#06b6d4",
    accentTo: "#2563eb",
    badgeColor: "#22d3ee",
    description:
      "Crafting responsive enterprise dashboards, accessible design systems, motion choreography, and high-clarity data visualization interfaces.",
    skills: ["Design Systems", "Tailwind CSS", "Responsive UI", "Prototyping"],
  },
  {
    id: "payment-security",
    title: "FinTech & Payment Gateways",
    issuer: "Enterprise Commerce Track",
    date: "2024",
    credentialId: "PAY-2024-6610",
    category: "FinTech",
    accentFrom: "#0ea5e9",
    accentTo: "#1e3a8a",
    badgeColor: "#38bdf8",
    description:
      "Implementing secure multi-gateway checkout orchestration, server-to-server webhook signature verification, BNPL flows, and automated reconciliation.",
    skills: ["PayHere", "Mintpay", "Koko BNPL", "Webhooks"],
  },
  {
    id: "devops-ci-cd",
    title: "DevOps, Linux & PM2 Ops",
    issuer: "Linux Foundation Track",
    date: "2024",
    credentialId: "OPS-2024-2094",
    category: "DevOps",
    accentFrom: "#1d4ed8",
    accentTo: "#0f172a",
    badgeColor: "#60a5fa",
    description:
      "Zero-downtime deployment workflows, PM2 process clustering, automated cron orchestration, Nginx reverse proxies, and environment hardening.",
    skills: ["PM2", "Nginx", "CI/CD", "Linux Server"],
  },
  {
    id: "mobile-cloud-messaging",
    title: "Mobile Cloud & Realtime Ops",
    issuer: "Firebase · Google Cloud",
    date: "2025",
    credentialId: "FCM-2025-3305",
    category: "Mobile & Cloud",
    accentFrom: "#0284c7",
    accentTo: "#1d4ed8",
    badgeColor: "#7dd3fc",
    description:
      "Cross-platform mobile backend architecture featuring Firebase Cloud Messaging (FCM), Google & Apple Sign-In, and app version lifecycle control.",
    skills: ["Firebase FCM", "Google Auth", "Apple Sign-In", "Mobile APIs"],
  },
];

const ITEMS_PER_PAGE = 6;

// ============================================================================
// Certificate Visual Plate (Displays real image or crisp architectural mockup)
// ============================================================================
function CertificatePlate({
  cert,
  large = false,
}: {
  cert: CertificationItem;
  large?: boolean;
}) {
  if (cert.image) {
    return (
      <div className="relative w-full h-full bg-[#040a17] overflow-hidden">
        <Image
          src={cert.image}
          alt={`${cert.title} — ${cert.issuer}`}
          fill
          unoptimized
          className="object-contain p-1"
          sizes={large ? "90vw" : "(max-width: 1024px) 50vw, 22vw"}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-linear-to-br from-[#f8fbff] via-[#eef5ff] to-[#e2eefc] text-[#0b1930] flex flex-col justify-between ${
        large ? "p-6 sm:p-8" : "p-2.5 sm:p-3 lg:p-[6%]"
      }`}
    >
      {/* Top Sapphire Accent Bar */}
      <div
        className="absolute inset-x-0 top-0 h-[4px]"
        style={{
          background: `linear-gradient(90deg, ${cert.accentFrom}, ${cert.accentTo})`,
        }}
      />

      {/* Subtle Architectural Watermark Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[14%] -bottom-[24%] w-[52%] aspect-square rounded-full border-[1.5px] border-sky-500/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8%] -bottom-[18%] w-[36%] aspect-square rounded-full border border-blue-600/15"
      />

      {/* Top Row: Issuer + Verified Seal */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`font-semibold uppercase tracking-[0.14em] text-[#1e4b7a] truncate ${
            large ? "text-xs sm:text-sm" : "text-[7px] sm:text-[9px] lg:text-[0.52vw]"
          }`}
        >
          {cert.issuer}
        </span>
        <span
          className={`shrink-0 inline-flex items-center justify-center rounded-full bg-linear-to-br from-sky-500 to-blue-700 text-white shadow-sm ${
            large ? "w-9 h-9" : "w-4 h-4 sm:w-5 sm:h-5 lg:w-[1.3vw] lg:h-[1.3vw]"
          }`}
        >
          <Award className={large ? "w-4.5 h-4.5" : "w-2.5 h-2.5 lg:w-[0.75vw] lg:h-[0.75vw]"} />
        </span>
      </div>

      {/* Center: Certificate Title & Recipient */}
      <div className="relative z-10 my-auto py-1">
        <div
          className={`uppercase tracking-[0.22em] text-sky-700/80 font-bold ${
            large ? "text-[11px] mb-1.5" : "text-[5.5px] sm:text-[7px] lg:text-[0.42vw] mb-0.5"
          }`}
        >
          Certificate of Achievement
        </div>
        <div
          className={`font-bold text-[#07142b] leading-[1.15] line-clamp-2 ${
            large ? "text-xl sm:text-3xl" : "text-[9.5px] sm:text-xs lg:text-[0.78vw]"
          }`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {cert.title}
        </div>
        <div
          className={`mt-1 font-medium text-slate-600 truncate ${
            large ? "text-sm sm:text-base mt-2" : "text-[7px] sm:text-[8.5px] lg:text-[0.5vw]"
          }`}
        >
          Awarded to <span className="font-semibold text-[#0b2545]">Thamalpath</span>
        </div>
      </div>

      {/* Bottom Row: Credential ID & Year */}
      <div className="relative z-10 flex items-center justify-between border-t border-sky-900/10 pt-1">
        <span
          className={`font-mono text-slate-500 truncate ${
            large ? "text-xs" : "text-[6px] sm:text-[7.5px] lg:text-[0.44vw]"
          }`}
        >
          ID: {cert.credentialId}
        </span>
        <span
          className={`font-semibold text-[#0c4a6e] ${
            large ? "text-xs" : "text-[6.5px] sm:text-[8px] lg:text-[0.46vw]"
          }`}
        >
          {cert.date}
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// Wall Frame Card Component
// ============================================================================
function CertificationFrame({
  cert,
  onSelect,
  variant = "wall",
}: {
  cert: CertificationItem;
  onSelect: (cert: CertificationItem) => void;
  variant?: "wall" | "card";
}) {
  const isWall = variant === "wall";

  return (
    <button
      type="button"
      onClick={() => onSelect(cert)}
      aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
      className={`group relative text-left flex flex-col bg-[#061124]/92 border border-sky-400/35 hover:border-sky-300/90 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
        isWall
          ? "p-[4%] rounded-[4px] shadow-[0_14px_30px_rgba(0,0,0,0.68),0_0_0_1px_rgba(56,189,248,0.08)] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(2,132,199,0.28),0_0_18px_rgba(56,189,248,0.22)]"
          : "p-2.5 sm:p-3 rounded-xl shadow-[0_14px_34px_rgba(0,0,0,0.55)] hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(14,165,233,0.22)]"
      }`}
    >
      {/* Subtle Top Spotlight Glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-linear-to-r from-transparent via-sky-300/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
      />

      {/* Inner Certificate Frame */}
      <div
        className={`relative w-full aspect-[16/10.5] overflow-hidden border border-sky-200/20 bg-[#040c1a] ${
          isWall ? "rounded-[2px]" : "rounded-lg"
        }`}
      >
        <CertificatePlate cert={cert} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-sky-400/0 group-hover:bg-sky-400/8 transition-colors duration-300"
        />
      </div>

      {/* Bottom Caption Bar */}
      <div
        className={`flex items-center justify-between gap-1.5 ${
          isWall ? "pt-[4.5%] px-[1%]" : "pt-2.5 px-0.5"
        }`}
      >
        <span
          className={`font-medium text-sky-100/90 group-hover:text-white truncate transition-colors ${
            isWall
              ? "text-[0.68vw] xl:text-[0.66vw] tracking-[0.02em]"
              : "text-xs sm:text-sm tracking-wide"
          }`}
        >
          {cert.title}
        </span>
        <ArrowUpRight
          className={`shrink-0 text-sky-300/75 group-hover:text-sky-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform ${
            isWall ? "w-[0.82vw] h-[0.82vw]" : "w-3.5 h-3.5 sm:w-4 sm:h-4"
          }`}
        />
      </div>
    </button>
  );
}

// ============================================================================
// Main Certifications Section
// ============================================================================
export function Certifications() {
  const [page, setPage] = useState(0);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null,
  );

  const totalItems = CERTIFICATIONS_DATA.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const startIndex = page * ITEMS_PER_PAGE;
  const visibleCerts = CERTIFICATIONS_DATA.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const rangeStart = String(startIndex + 1).padStart(2, "0");
  const rangeEnd = String(
    Math.min(startIndex + ITEMS_PER_PAGE, totalItems),
  ).padStart(2, "0");
  const totalLabel = String(totalItems).padStart(2, "0");

  const handlePrevPage = useCallback(() => {
    setPage((prev) => (prev > 0 ? prev - 1 : totalPages - 1));
  }, [totalPages]);

  const handleNextPage = useCallback(() => {
    setPage((prev) => (prev < totalPages - 1 ? prev + 1 : 0));
  }, [totalPages]);

  const handleSelectPrevCert = useCallback(() => {
    if (!selectedCert) return;
    const idx = CERTIFICATIONS_DATA.findIndex((c) => c.id === selectedCert.id);
    const nextIdx = (idx - 1 + totalItems) % totalItems;
    setSelectedCert(CERTIFICATIONS_DATA[nextIdx]);
  }, [selectedCert, totalItems]);

  const handleSelectNextCert = useCallback(() => {
    if (!selectedCert) return;
    const idx = CERTIFICATIONS_DATA.findIndex((c) => c.id === selectedCert.id);
    const nextIdx = (idx + 1) % totalItems;
    setSelectedCert(CERTIFICATIONS_DATA[nextIdx]);
  }, [selectedCert, totalItems]);

  // Keyboard navigation when lightbox modal is open
  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
      else if (e.key === "ArrowLeft") handleSelectPrevCert();
      else if (e.key === "ArrowRight") handleSelectNextCert();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCert, handleSelectPrevCert, handleSelectNextCert]);

  return (
    <section
      id="certifications"
      aria-label="Certifications"
      className="relative w-full bg-[#01040c] text-zinc-100 overflow-hidden border-t border-sky-400/15"
    >
      {/* Top Cyber-Sapphire Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-sky-400/50 to-transparent z-30"
      />

      {/* =====================================================================
          DESKTOP & LARGE SCREEN VIEW (lg: >= 1024px, including 1440px–2560px+)
          Aspect-locked 16:9 spatial gallery so every frame aligns 1:1 with the
          matte architectural wall on all desktop & ultra-wide monitors.
          ===================================================================== */}
      <div className="hidden lg:flex w-full justify-center bg-[#01040c]">
        <div className="relative w-full max-w-[1920px] aspect-[16/9] overflow-hidden select-none">
          {/* Background Architectural Gallery Photo */}
          <Image
            src="/cetification-bg.png"
            alt="Architectural gallery wall with blue-hour skyline view"
            fill
            priority={false}
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Seamless Side & Vertical Blending Vignettes for Ultra-Wide Screens */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#020816]/72 via-transparent to-[#01040c]/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[12%] bg-linear-to-b from-[#01040c]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-linear-to-t from-[#01040c]/88 via-[#01040c]/30 to-transparent"
          />

          {/* LEFT EDITORIAL COLUMN (Over Twilight Window) */}
          <div className="absolute left-[2.8%] top-[10%] w-[18.5%] z-20 flex flex-col">
            <h2
              className="uppercase leading-[0.98] tracking-[0.03em] text-white drop-shadow-[0_4px_20px_rgba(2,6,23,0.85)]"
              style={{
                fontFamily: "'Cinzel', Georgia, serif",
                fontSize: "clamp(1.35rem, 2.35vw, 2.95rem)",
                fontWeight: 600,
              }}
            >
              <span className="block">Learning</span>
              <span className="block">Creating</span>
              <span className="block">Achieving</span>
              <span className="block text-sky-300 drop-shadow-[0_0_24px_rgba(56,189,248,0.45)]">
                More.
              </span>
            </h2>

            <p
              className="mt-[7%] uppercase tracking-[0.14em] leading-[1.65] text-sky-100/85 drop-shadow-[0_2px_10px_rgba(2,6,23,0.9)]"
              style={{
                fontSize: "clamp(0.55rem, 0.62vw, 0.78rem)",
              }}
            >
              Certificates are milestones. The real achievement is the person I
              am becoming.
            </p>

            <div className="my-[7%] w-[24%] h-px bg-linear-to-r from-sky-300/80 to-transparent" />

            <ul
              className="space-y-[2.5%] uppercase tracking-[0.22em] font-semibold text-sky-100/90 drop-shadow-[0_2px_10px_rgba(2,6,23,0.9)]"
              style={{
                fontSize: "clamp(0.56rem, 0.64vw, 0.8rem)",
              }}
            >
              <li>Learn</li>
              <li>Practice</li>
              <li>Build</li>
              <li>Achieve</li>
              <li className="text-sky-300">Repeat</li>
            </ul>
          </div>

          {/* CENTER-RIGHT GALLERY WALL (Perspective-Mounted Certificates) */}
          <div
            className="absolute left-[40.5%] top-[10.5%] w-[44.2%] z-20"
            style={{
              transform: "perspective(1600px) rotateY(-5deg) skewY(0.8deg)",
              transformOrigin: "left center",
            }}
          >
            {/* Italic Quote Header */}
            <div className="text-center mb-[3.5%]">
              <p
                className="italic text-sky-200/95 leading-[1.22] drop-shadow-[0_4px_18px_rgba(2,6,23,0.85)]"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(1.05rem, 1.72vw, 2.15rem)",
                }}
              >
                Milestones on the way
                <br />
                to a bigger me.
              </p>
            </div>

            {/* Wall Meta Header Row */}
            <div className="flex items-center justify-between mb-[2.2%] px-[0.4%]">
              <span
                className="uppercase tracking-[0.28em] font-semibold text-sky-100/80"
                style={{ fontSize: "clamp(0.58rem, 0.72vw, 0.88rem)" }}
              >
                Certifications
              </span>
              <span
                className="font-mono tracking-[0.18em] text-sky-200/75"
                style={{ fontSize: "clamp(0.56rem, 0.68vw, 0.84rem)" }}
              >
                {rangeStart} – {rangeEnd} / {totalLabel}
              </span>
            </div>

            {/* 3x2 Framed Certificates Wall Grid */}
            <div className="grid grid-cols-3 gap-[2.2%]">
              {visibleCerts.map((cert) => (
                <CertificationFrame
                  key={cert.id}
                  cert={cert}
                  onSelect={setSelectedCert}
                  variant="wall"
                />
              ))}
            </div>

            {/* Wall Footer Bar: Hint + Pagination */}
            <div className="mt-[2.8%] flex items-center justify-between px-[0.4%]">
              <div>
                <p
                  className="uppercase tracking-[0.22em] text-sky-200/65"
                  style={{ fontSize: "clamp(0.5rem, 0.58vw, 0.72rem)" }}
                >
                  Select a frame to view
                </p>
                <p
                  className="mt-[2%] uppercase tracking-[0.2em] font-semibold text-sky-100/85"
                  style={{ fontSize: "clamp(0.52rem, 0.62vw, 0.76rem)" }}
                >
                  The skills behind the story
                </p>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    aria-label="Previous certification page"
                    className="w-8 h-8 xl:w-9 xl:h-9 rounded-[4px] border border-sky-400/40 bg-[#051024]/85 text-sky-200 hover:bg-sky-500/20 hover:border-sky-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPage}
                    aria-label="Next certification page"
                    className="w-8 h-8 xl:w-9 xl:h-9 rounded-[4px] border border-sky-400/40 bg-[#051024]/85 text-sky-200 hover:bg-sky-500/20 hover:border-sky-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET VIEW (< 1024px: 320px–1023px)
          Cinematic top visual banner + crisp responsive 1-col / 2-col grid
          below so every certificate frame is legible and easy to tap.
          ===================================================================== */}
      <div className="lg:hidden relative w-full bg-[#020612]">
        {/* Top Atmospheric Hero Banner */}
        <div className="relative w-full aspect-[16/11] sm:aspect-[16/9] overflow-hidden">
          <Image
            src="/cetification-bg.png"
            alt="Architectural gallery wall with blue-hour skyline view"
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-[28%_center] sm:object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#020612]/90 via-[#020612]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#020612] via-[#020612]/70 to-transparent"
          />

          {/* Editorial Title Overlay */}
          <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-8 max-w-[68%] sm:max-w-[52%]">
            <h2
              className="uppercase text-2xl sm:text-4xl leading-[1.02] tracking-[0.04em] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]"
              style={{
                fontFamily: "'Cinzel', Georgia, serif",
                fontWeight: 600,
              }}
            >
              <span className="block">Learning</span>
              <span className="block">Creating</span>
              <span className="block">Achieving</span>
              <span className="block text-sky-300">More.</span>
            </h2>
            <p className="mt-2.5 sm:mt-3 text-[10px] sm:text-xs uppercase tracking-[0.14em] leading-relaxed text-sky-100/85">
              Certificates are milestones. The real achievement is the person I
              am becoming.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[9.5px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold text-sky-200/85">
              <span>Learn</span>
              <span className="text-sky-400/60">·</span>
              <span>Practice</span>
              <span className="text-sky-400/60">·</span>
              <span>Build</span>
              <span className="text-sky-400/60">·</span>
              <span>Achieve</span>
              <span className="text-sky-400/60">·</span>
              <span className="text-sky-300">Repeat</span>
            </div>
          </div>
        </div>

        {/* Responsive Gallery Wall Grid */}
        <div className="relative px-4 sm:px-8 pb-14 pt-4 max-w-4xl mx-auto">
          <div className="text-center mb-6">
            <p
              className="italic text-xl sm:text-2xl text-sky-200 leading-snug"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Milestones on the way to a bigger me.
            </p>
          </div>

          <div className="flex items-center justify-between mb-4 border-b border-sky-400/15 pb-2.5">
            <span className="text-xs sm:text-sm uppercase tracking-[0.26em] font-semibold text-sky-100/90">
              Certifications
            </span>
            <span className="font-mono text-xs tracking-[0.16em] text-sky-300/80">
              {rangeStart} – {rangeEnd} / {totalLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {visibleCerts.map((cert) => (
              <CertificationFrame
                key={cert.id}
                cert={cert}
                onSelect={setSelectedCert}
                variant="card"
              />
            ))}
          </div>

          {/* Mobile / Tablet Footer & Pagination */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-sky-200/65">
                Tap any frame to inspect
              </p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.18em] font-semibold text-sky-100/85">
                The skills behind the story
              </p>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrevPage}
                  aria-label="Previous certification page"
                  className="w-10 h-10 rounded-lg border border-sky-400/40 bg-[#07152c] text-sky-200 active:scale-95 hover:bg-sky-500/20 hover:border-sky-300 transition-all flex items-center justify-center"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextPage}
                  aria-label="Next certification page"
                  className="w-10 h-10 rounded-lg border border-sky-400/40 bg-[#07152c] text-sky-200 active:scale-95 hover:bg-sky-500/20 hover:border-sky-300 transition-all flex items-center justify-center"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =====================================================================
          INTERACTIVE CERTIFICATE LIGHTBOX MODAL
          ===================================================================== */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#01040c]/88 backdrop-blur-md"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#061124] border border-sky-400/35 shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(56,189,248,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#061124]/95 backdrop-blur-md border-b border-sky-400/15">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-300 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-sky-300/80 font-semibold truncate">
                    {selectedCert.category}
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-white truncate">
                    {selectedCert.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSelectPrevCert}
                  aria-label="Previous certificate"
                  className="w-8 h-8 rounded-lg border border-sky-400/30 bg-[#091a36] text-sky-200 hover:bg-sky-500/20 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleSelectNextCert}
                  aria-label="Next certificate"
                  className="w-8 h-8 rounded-lg border border-sky-400/30 bg-[#091a36] text-sky-200 hover:bg-sky-500/20 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-lg border border-sky-400/30 bg-[#091a36] text-sky-200 hover:bg-sky-500/20 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-5">
              {/* Large Certificate Visual */}
              <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-sky-300/25 shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
                <CertificatePlate cert={selectedCert} large />
              </div>

              {/* Metadata & Description */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-sky-100/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-sky-400" />
                    {selectedCert.issuer}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-sky-400" />
                    Issued {selectedCert.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300/90">
                    <CheckCircle2 className="w-4 h-4 text-sky-400" />
                    ID: {selectedCert.credentialId}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedCert.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-sky-500/12 border border-sky-400/25 text-sky-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {selectedCert.verifyUrl && (
                  <div className="pt-2">
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30 hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      Verify Credential
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
