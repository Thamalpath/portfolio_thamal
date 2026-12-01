"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  PenLine,
  Send,
  X,
} from "lucide-react";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

// ============================================================================
// Contact Configuration (Update URLs / Email here anytime)
// ============================================================================
const CONTACT_CONFIG = {
  email: "thamalpathsathimantha3@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/thamalpath",
  githubUrl: "https://github.com/Thamalpath",
  displayName: "Thamalpath Sathimantha",
};

interface ContactCardData {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  external?: boolean;
  icon: React.ReactNode;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [messageText, setMessageText] = useState("");

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_CONFIG.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleBackToTop = () => {
    const startY = window.scrollY;
    if (startY <= 2) return;
    const duration = Math.min(1300, Math.max(650, startY * 0.35));
    let startTime: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (ts: number) => {
      if (startTime === null) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      window.scrollTo({
        top: startY * (1 - easeInOutCubic(progress)),
        behavior: "instant",
      });
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`,
    );
    const body = encodeURIComponent(
      `Hi Thamalpath,\n\n${messageText.trim()}\n\n— ${senderName.trim() || "Visitor"}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ""
      }`,
    );
    window.location.href = `mailto:${CONTACT_CONFIG.email}?subject=${subject}&body=${body}`;
    setMessageModalOpen(false);
  };

  useEffect(() => {
    if (!messageModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMessageModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [messageModalOpen]);

  const contactCards: ContactCardData[] = [
    {
      id: "email",
      label: "Email",
      sublabel: CONTACT_CONFIG.email,
      href: `mailto:${CONTACT_CONFIG.email}`,
      icon: <Mail className="w-4 h-4 lg:w-[1.05vw] lg:h-[1.05vw]" />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      sublabel: "Let's connect",
      href: CONTACT_CONFIG.linkedinUrl,
      external: true,
      icon: <LinkedInIcon className="w-4 h-4 lg:w-[1.05vw] lg:h-[1.05vw]" />,
    },
    {
      id: "github",
      label: "GitHub",
      sublabel: "Explore my work",
      href: CONTACT_CONFIG.githubUrl,
      external: true,
      icon: <GitHubIcon className="w-4 h-4 lg:w-[1.05vw] lg:h-[1.05vw]" />,
    },
  ];

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative w-full bg-[#01040c] text-zinc-100 overflow-hidden border-t border-sky-400/15"
    >
      {/* Top Cyber-Sapphire Horizon Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-sky-400/50 to-transparent z-30"
      />

      {/* =====================================================================
          DESKTOP & LARGE SCREEN VIEW (lg: >= 1024px, including 1440px–2560px+)
          Aspect-locked 16:9 cinematic studio stage so the right-side Contact UI
          sits cleanly inside the dark obsidian-navy space of contact.png.
          ===================================================================== */}
      <div className="hidden lg:flex w-full justify-center bg-[#01040c]">
        <div className="relative w-full max-w-[1920px] aspect-[16/9] overflow-hidden select-none">
          {/* Background Studio Portrait */}
          <Image
            src="/contact.png"
            alt="Thamalpath standing beside a creative vision board in a dark-blue studio"
            fill
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Seamless Vignettes & Edge Blends for Ultra-Wide Monitors */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#01040c]/20 via-transparent to-[#020816]/85"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[12%] bg-linear-to-b from-[#01040c]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[14%] bg-linear-to-t from-[#01040c]/90 via-[#01040c]/30 to-transparent"
          />

          {/* Top Center Subtle Hairline Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[2.8%] left-[63%] w-[7%] flex items-center justify-center gap-2 z-20"
          >
            <span className="h-px flex-1 bg-sky-300/45" />
            <span className="w-1 h-1 rounded-full bg-sky-300 shadow-[0_0_8px_#38bdf8]" />
            <span className="h-px flex-1 bg-sky-300/45" />
          </div>

          {/* Top-Right Subtle Handwritten Accent Note */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[11%] right-[3.5%] z-20 text-right -rotate-6"
          >
            <p
              className="italic text-sky-200/75 leading-[1.25]"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(0.7rem, 0.92vw, 1.15rem)",
              }}
            >
              Same
              <br />
              Curiosity,
              <br />A Brighter
              <br />
              Tomorrow
            </p>
          </div>

          {/* RIGHT CONTACT STAGE (Aligned over clean dark negative space 55%–96%) */}
          <div className="absolute left-[54.5%] right-[4%] top-[14%] bottom-[7%] z-20 flex flex-col justify-between">
            {/* Heading Block */}
            <div>
              <h2
                className="uppercase leading-[0.98] tracking-[0.04em]"
                style={{
                  fontFamily: "'Cinzel', Georgia, serif",
                  fontSize: "clamp(2.1rem, 3.85vw, 4.7rem)",
                  fontWeight: 600,
                }}
              >
                <span className="block text-white drop-shadow-[0_4px_20px_rgba(2,6,23,0.85)]">
                  Let&apos;s
                </span>
                <span className="block text-sky-300 drop-shadow-[0_0_26px_rgba(56,189,248,0.42)]">
                  Connect.
                </span>
              </h2>

              <p
                className="mt-[2.8%] text-sky-100/80 leading-[1.55] max-w-[68%]"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(0.85rem, 1.12vw, 1.38rem)",
                }}
              >
                Good ideas start with
                <br />a simple conversation.
              </p>
            </div>

            {/* 3-Column Interactive Contact Cards */}
            <div className="grid grid-cols-3 gap-[2.2%] my-auto">
              {contactCards.map((card) => (
                <a
                  key={card.id}
                  href={card.href}
                  target={card.external ? "_blank" : undefined}
                  rel={card.external ? "noopener noreferrer" : undefined}
                  className="group relative flex flex-col justify-between min-h-[118px] xl:min-h-[146px] 2xl:min-h-[170px] p-[9%] rounded-[6px] bg-[#040d1d]/82 backdrop-blur-md border border-sky-400/30 hover:border-sky-300/90 hover:bg-[#071630]/92 transition-all duration-300 shadow-[0_14px_34px_rgba(0,0,0,0.6)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(14,165,233,0.22)]"
                >
                  {/* Top Subtle Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 top-0 h-px bg-linear-to-r from-transparent via-sky-300/60 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"
                  />

                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center justify-center w-7 h-7 xl:w-8 xl:h-8 rounded-[5px] bg-sky-500/12 border border-sky-400/30 text-sky-300 group-hover:bg-sky-400/20 group-hover:text-white transition-colors">
                      {card.icon}
                    </span>

                    {card.id === "email" && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        title={copied ? "Email copied!" : "Copy email address"}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 px-1.5 py-1 rounded bg-sky-500/12 border border-sky-400/25 text-sky-200 hover:bg-sky-400/25 hover:text-white text-[9px] uppercase tracking-wider font-mono transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-2.5 h-2.5 text-emerald-300" />
                            <span className="text-emerald-200">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-2.5 h-2.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="my-auto pt-2">
                    <h3
                      className="text-sky-200 group-hover:text-white font-semibold transition-colors"
                      style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: "clamp(0.95rem, 1.25vw, 1.55rem)",
                      }}
                    >
                      {card.label}
                    </h3>
                    <p
                      className="mt-1 text-slate-300/85 group-hover:text-sky-100/95 truncate transition-colors"
                      style={{
                        fontSize: "clamp(0.6rem, 0.72vw, 0.88rem)",
                      }}
                    >
                      {card.sublabel}
                    </p>
                  </div>

                  <div className="flex justify-end pt-1">
                    <ArrowUpRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-sky-300/70 group-hover:text-sky-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>

            {/* Middle Divider + Quick Message Button */}
            <div className="flex items-center gap-4 my-[2%]">
              <span className="h-px flex-1 bg-linear-to-r from-sky-400/35 via-sky-300/20 to-transparent" />
              <span
                className="uppercase tracking-[0.26em] text-sky-200/70 font-medium whitespace-nowrap"
                style={{ fontSize: "clamp(0.5rem, 0.58vw, 0.72rem)" }}
              >
                Ideas &nbsp;/&nbsp; Collaborations &nbsp;/&nbsp; Opportunities
              </span>
              <span className="h-px flex-1 bg-linear-to-l from-sky-400/35 via-sky-300/20 to-transparent" />

              <button
                type="button"
                onClick={() => setMessageModalOpen(true)}
                aria-label="Write a quick message"
                title="Write a quick message"
                className="group relative shrink-0 w-10 h-10 xl:w-12 xl:h-12 rounded-full border border-sky-400/45 bg-[#051226]/90 text-sky-200 hover:border-sky-300 hover:bg-sky-500/20 hover:text-white transition-all flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.18)] cursor-pointer"
              >
                <PenLine className="w-4 h-4 xl:w-4.5 xl:h-4.5 group-hover:scale-110 transition-transform" />
              </button>
            </div>

            {/* Bottom Quote & Signature Row */}
            <div className="flex items-end justify-between gap-4 pt-[1%]">
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="text-sky-400/70 leading-none select-none"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(1.3rem, 1.9vw, 2.3rem)",
                  }}
                >
                  &ldquo;
                </span>
                <p
                  className="italic text-sky-100/85 leading-[1.35]"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "clamp(0.76rem, 0.96vw, 1.18rem)",
                  }}
                >
                  Let&apos;s create
                  <br />
                  something meaningful.
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="border-l border-sky-400/40 pl-3 text-left">
                  <p
                    className="uppercase tracking-[0.2em] text-sky-200/70 leading-[1.45]"
                    style={{ fontSize: "clamp(0.46rem, 0.54vw, 0.66rem)" }}
                  >
                    Same Curiosity.
                    <br />A Brighter
                    <br />
                    Tomorrow.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleBackToTop}
                  aria-label="Back to top"
                  title="Back to top"
                  className="w-8 h-8 xl:w-9 xl:h-9 rounded-full border border-sky-400/35 bg-[#051226]/85 text-sky-200 hover:border-sky-300 hover:bg-sky-500/20 hover:text-white transition-all flex items-center justify-center cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET VIEW (< 1024px: 320px–1023px)
          Cinematic portrait hero banner on top + crisp full-width contact cards
          and footer below for effortless readability & tap interaction.
          ===================================================================== */}
      <div className="lg:hidden relative w-full bg-[#020612]">
        {/* Top Cinematic Portrait Banner */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
          <Image
            src="/contact.png"
            alt="Thamalpath standing beside a creative vision board in a dark-blue studio"
            fill
            quality={90}
            sizes="100vw"
            className="object-cover object-[22%_center] sm:object-[25%_center]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#020612] via-[#020612]/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-transparent to-[#020612]/70"
          />
        </div>

        {/* Mobile / Tablet Contact Content */}
        <div className="relative px-5 sm:px-8 pb-14 -mt-8 sm:-mt-12 max-w-4xl mx-auto z-10">
          <div className="mb-6">
            <h2
              className="uppercase text-3xl sm:text-5xl leading-[1.0] tracking-[0.04em]"
              style={{
                fontFamily: "'Cinzel', Georgia, serif",
                fontWeight: 600,
              }}
            >
              <span className="block text-white">Let&apos;s</span>
              <span className="block text-sky-300 drop-shadow-[0_0_20px_rgba(56,189,248,0.4)]">
                Connect.
              </span>
            </h2>

            <p
              className="mt-3 text-base sm:text-lg text-sky-100/80 leading-relaxed"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Good ideas start with a simple conversation.
            </p>
          </div>

          {/* Responsive Contact Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
            {contactCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-xl bg-[#061124]/92 border border-sky-400/30 hover:border-sky-300/85 active:scale-[0.99] transition-all shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-300">
                    {card.icon}
                  </span>

                  {card.id === "email" ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-500/15 border border-sky-400/30 text-sky-200 text-[10px] uppercase tracking-wider font-mono"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-300" />
                          <span className="text-emerald-200">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-sky-300/75 group-hover:text-sky-200" />
                  )}
                </div>

                <div>
                  <h3
                    className="text-lg sm:text-xl font-semibold text-sky-200 group-hover:text-white"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {card.label}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300/85 break-all sm:truncate">
                    {card.sublabel}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Quick Message CTA + Divider */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-sky-400/15">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-sky-200/70">
              Ideas &nbsp;/&nbsp; Collaborations &nbsp;/&nbsp; Opportunities
            </span>

            <button
              type="button"
              onClick={() => setMessageModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-sky-500/18 border border-sky-400/40 text-sky-100 hover:bg-sky-500/28 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              <PenLine className="w-3.5 h-3.5 text-sky-300" />
              Write a Message
            </button>
          </div>

          {/* Mobile Footer Row */}
          <div className="mt-6 flex items-end justify-between gap-4">
            <p
              className="italic text-sm sm:text-base text-sky-100/85"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              &ldquo;Let&apos;s create something meaningful.&rdquo;
            </p>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="shrink-0 w-10 h-10 rounded-full border border-sky-400/35 bg-[#06142a] text-sky-200 active:scale-95 flex items-center justify-center"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Copyright Strip */}
      <div className="w-full border-t border-sky-400/10 bg-[#01030a] px-5 py-4 text-center">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-slate-500">
          © {new Date().getFullYear()} {CONTACT_CONFIG.displayName} · Crafted
          with Precision
        </p>
      </div>

      {/* =====================================================================
          QUICK MESSAGE COMPOSER MODAL
          ===================================================================== */}
      {messageModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Send a message"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#01040c]/88 backdrop-blur-md"
          onClick={() => setMessageModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#061124] border border-sky-400/35 shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(56,189,248,0.16)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-sky-400/15">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-sky-300/80 font-semibold">
                  Direct Inquiry
                </p>
                <h3
                  className="text-lg font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Start a Conversation
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setMessageModalOpen(false)}
                aria-label="Close message dialog"
                className="w-8 h-8 rounded-lg border border-sky-400/30 bg-[#091a36] text-sky-200 hover:bg-sky-500/20 hover:text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendMessage} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-sky-200/80 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#030a18] border border-sky-400/25 focus:border-sky-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-sky-200/80 mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#030a18] border border-sky-400/25 focus:border-sky-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-sky-200/80 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Tell me about your project, idea, or opportunity..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#030a18] border border-sky-400/25 focus:border-sky-400 focus:outline-none text-sm text-white placeholder:text-slate-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs text-sky-300/85 hover:text-sky-200 font-mono cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span className="text-emerald-200">Email copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-linear-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs uppercase tracking-[0.18em] font-bold shadow-[0_6px_20px_rgba(14,165,233,0.35)] transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Open Mail App
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
