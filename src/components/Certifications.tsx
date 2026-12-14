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
// Certification Types & Data (Backed by /public/cetificates)
// ============================================================================
export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId: string;
  category: string;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
  description: string;
  skills: string[];
  /** Certificate image under /cetificates/... */
  image: string;
  verifyUrl?: string;
}

const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "ibm-react-course",
    title: "Developing Front-End Apps with React",
    issuer: "IBM · Coursera",
    date: "Jun 27, 2025",
    credentialId: "DQJFFMXCH8VJ",
    category: "React & Frontend",
    accentFrom: "#0ea5e9",
    accentTo: "#1d4ed8",
    badgeColor: "#38bdf8",
    description:
      "Authorized by IBM and offered through Coursera, covering modern React component architecture, hooks, state management, REST integration, and production front-end application engineering.",
    skills: ["React", "JSX", "Hooks & State", "Front-End Apps"],
    image: "/cetificates/Developing Front-End Apps with React.webp",
    verifyUrl: "https://coursera.org/verify/DQJFFMXCH8VJ",
  },
  {
    id: "ibm-react-v2-credential",
    title: "Front-end Development with React V2",
    issuer: "IBM Skills Network · Credly",
    date: "Jun 27, 2025",
    credentialId: "745678a2-993a-4373-9985-a54ebbcbc18c",
    category: "IBM Digital Credential",
    accentFrom: "#2563eb",
    accentTo: "#1e40af",
    badgeColor: "#60a5fa",
    description:
      "Verified IBM Digital Credential issued via Coursera & Credly recognizing hands-on proficiency in React V2 component lifecycles, interactive UI workflows, and scalable front-end architecture.",
    skills: ["React V2", "IBM Skills Network", "SPA Architecture", "Credly"],
    image: "/cetificates/IBM Front-end Development with React V2.webp",
    verifyUrl:
      "https://www.credly.com/badges/745678a2-993a-4373-9985-a54ebbcbc18c",
  },
  {
    id: "uom-server-side-web",
    title: "Server-side Web Programming",
    issuer: "University of Moratuwa · CODL",
    credentialId: "qSz2pGbrE3",
    category: "Backend Engineering",
    accentFrom: "#0284c7",
    accentTo: "#1e3a8a",
    badgeColor: "#38bdf8",
    description:
      "Online learning programme conducted by the Department of Information Technology, Faculty of Information Technology, University of Moratuwa focusing on server-side web architecture, APIs, and database-driven systems.",
    skills: ["Server-Side Web", "REST APIs", "Backend Logic", "Databases"],
    image: "/cetificates/Server-side_Web_Programming_E-Certificate.webp",
    verifyUrl: "https://open.uom.lk/verify",
  },
  {
    id: "uom-front-end-web",
    title: "Front-End Web Development",
    issuer: "University of Moratuwa · CODL",
    credentialId: "eb7wKJ8F1l",
    category: "Frontend Development",
    accentFrom: "#38bdf8",
    accentTo: "#0284c7",
    badgeColor: "#7dd3fc",
    description:
      "Online learning programme conducted by the Department of Information Technology, Faculty of Information Technology, University of Moratuwa covering responsive front-end engineering, JavaScript, and modern web interfaces.",
    skills: ["HTML5 & CSS3", "JavaScript", "Responsive UI", "Web Apps"],
    image: "/cetificates/Front-End_Web_Development_E-Certificate.webp",
    verifyUrl: "https://open.uom.lk/verify",
  },
  {
    id: "uom-web-design",
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa · CODL",
    credentialId: "GkE7iN1BGZ",
    category: "Web Design",
    accentFrom: "#06b6d4",
    accentTo: "#2563eb",
    badgeColor: "#22d3ee",
    description:
      "Online learning programme conducted by the Department of Information Technology, Faculty of Information Technology, University of Moratuwa covering semantic web design, responsive layouts, and UI fundamentals.",
    skills: ["Web Design", "Semantic HTML", "CSS Layouts", "UI Fundamentals"],
    image: "/cetificates/Web_Design_for_Beginners_E-Certificate.webp",
    verifyUrl: "https://open.uom.lk/verify",
  },
  {
    id: "elearning-web-dev",
    title: "Web Developing for Beginners [LIVE]",
    issuer: "eLearning.lk · Batch 01",
    date: "Sep 8, 2023",
    credentialId: "ELK-LIVE-BATCH-01",
    category: "Web Development",
    accentFrom: "#0ea5e9",
    accentTo: "#0f766e",
    badgeColor: "#38bdf8",
    description:
      "Certificate of Completion awarded by eLearning.lk PVT LTD for successfully completing the live cohort Web Developing for Beginners programme with practical hands-on web development projects.",
    skills: ["Web Development", "Live Cohort", "HTML / CSS / JS", "Foundations"],
    image: "/cetificates/Web Dev Cetificate.jpg",
  },
  {
    id: "uom-python-programming",
    title: "Python Programming",
    issuer: "University of Moratuwa · CODL",
    credentialId: "T9JyhbVpyJ",
    category: "Python & CS",
    accentFrom: "#3b82f6",
    accentTo: "#4f46e5",
    badgeColor: "#818cf8",
    description:
      "Online learning programme conducted by the Department of Computer Science & Engineering, Faculty of Engineering, University of Moratuwa covering core Python programming, data structures, and algorithmic problem solving.",
    skills: ["Python", "Data Structures", "Problem Solving", "CSE · UoM"],
    image: "/cetificates/Python_Programming_E-Certificate.webp",
    verifyUrl: "https://open.uom.lk/verify",
  },
  {
    id: "uom-python-beginners",
    title: "Python for Beginners",
    issuer: "University of Moratuwa · CODL",
    date: "Mar 5, 2023",
    credentialId: "UeXnSi6F8r",
    category: "Python & CS",
    accentFrom: "#1d4ed8",
    accentTo: "#0f172a",
    badgeColor: "#60a5fa",
    description:
      "Online learning programme conducted by the Department of Computer Science & Engineering, Faculty of Engineering, University of Moratuwa establishing foundational programming logic and Python fundamentals.",
    skills: ["Python Basics", "Programming Logic", "Algorithms", "CSE · UoM"],
    image: "/cetificates/Python_for_Beginners_E-Certificate.webp",
    verifyUrl: "https://open.uom.lk/verify",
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
  return (
    <div className="relative w-full h-full bg-[#040a17] overflow-hidden">
      <Image
        src={encodeURI(cert.image)}
        alt={`${cert.title} — ${cert.issuer}`}
        fill
        unoptimized
        className={large ? "object-contain p-1.5 sm:p-2" : "object-contain p-0.5"}
        sizes={large ? "90vw" : "(max-width: 1024px) 50vw, 22vw"}
      />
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
                  {selectedCert.date && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-sky-400" />
                      Issued {selectedCert.date}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300/90 break-all">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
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

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={encodeURI(selectedCert.image)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-100 hover:bg-sky-500/30 hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    Open Full Certificate
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#091a36] border border-sky-400/30 text-sky-200 hover:bg-sky-500/20 hover:border-sky-300/60 hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      Verify Credential
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
