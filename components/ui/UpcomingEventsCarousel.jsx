"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, ChevronLeft, ChevronRight, Heart, Ticket } from "lucide-react";

const AUTO_MS = 5000;

/** Event ends at end of day (East Africa Time). Past events are hidden. */
const allSlides = [
  {
    id: "acf-mombasa-2026",
    eyebrow: "Featured Event",
    title: "Africa Childcare Forum 2026",
    theme: "Uniting for Care: Africa’s Call to the World",
    date: "13 – 15 October 2026",
    endsAt: "2026-10-15T23:59:59+03:00",
    venue: "PrideInn Flamingo Beach Resort & Spa, Mombasa",
    summary:
      "Join Africa’s leading continental childcare forum — a co-learning platform accelerating quality, affordable and inclusive childcare systems across the continent.",
    image: "/events/acf-poster.jpg",
    imageAlt: "Africa Childcare Forum Mombasa 2026 poster",
    primaryCta: {
      label: "Register Now",
      href: "https://acf.uthabitiafrica.org/",
      external: true,
      icon: <Ticket size={18} />,
    },
    secondaryCta: {
      label: "Donate to Support",
      href: "/donate",
      external: false,
      icon: <Heart size={18} />,
    },
  },
  {
    id: "feeding-hope-2026",
    eyebrow: "Upcoming Initiative",
    title: "Feeding Hope Initiative",
    theme: "An early Christmas festival for children",
    date: "November 2026",
    endsAt: "2026-11-30T23:59:59+03:00",
    venue: "Kenya · Community celebration",
    summary:
      "A joyful early Christmas festival bringing hope, care and celebration to children — part of Uthabiti’s commitment to communities and the care economy.",
    image: "/events/acf-mission.jpg",
    imageAlt: "Community gathering advancing childcare and care for children",
    primaryCta: {
      label: "Donate Now",
      href: "/donate",
      external: false,
      icon: <Heart size={18} />,
    },
    secondaryCta: {
      label: "Learn More",
      href: "/events",
      external: false,
      icon: <Calendar size={18} />,
    },
  },
];

function getActiveSlides(now = new Date()) {
  return allSlides.filter((slide) => new Date(slide.endsAt).getTime() >= now.getTime());
}

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

export default function UpcomingEventsCarousel() {
  const [slides, setSlides] = useState(() => getActiveSlides());
  const [[index, direction], setIndex] = useState([0, 1]);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const autoTimerRef = useRef(null);

  // Re-check for expired events periodically so the RCS disappears after events pass
  useEffect(() => {
    const refresh = () => {
      const nextSlides = getActiveSlides();
      setSlides(nextSlides);
      setIndex(([current]) => {
        if (nextSlides.length === 0) return [0, 1];
        if (current >= nextSlides.length) return [0, 1];
        return [current, 1];
      });
    };

    refresh();
    const watcher = setInterval(refresh, 60 * 1000);
    return () => clearInterval(watcher);
  }, []);

  const paginate = useCallback(
    (dir) => {
      setIndex(([current]) => {
        if (slides.length === 0) return [0, dir];
        const next = (current + dir + slides.length) % slides.length;
        return [next, dir];
      });
    },
    [slides.length]
  );

  const clearAuto = useCallback(() => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const scheduleAuto = useCallback(() => {
    clearAuto();
    if (pausedRef.current || slides.length < 2) return;
    autoTimerRef.current = setTimeout(() => {
      if (!pausedRef.current) paginate(1);
    }, AUTO_MS);
  }, [clearAuto, paginate, slides.length]);

  const pauseTemporarily = useCallback(() => {
    pausedRef.current = true;
    clearAuto();
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
      scheduleAuto();
    }, AUTO_MS);
  }, [clearAuto, scheduleAuto]);

  useEffect(() => {
    scheduleAuto();
    return () => {
      clearAuto();
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [index, scheduleAuto, clearAuto, slides.length]);

  if (slides.length === 0) return null;

  const safeIndex = Math.min(index, slides.length - 1);
  const slide = slides[safeIndex];

  return (
    <section
      id="upcoming-events"
      onMouseEnter={() => {
        pausedRef.current = true;
        clearAuto();
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        scheduleAuto();
      }}
      onFocusCapture={() => {
        pausedRef.current = true;
        clearAuto();
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          pausedRef.current = false;
          scheduleAuto();
        }
      }}
      style={{
        padding: "clamp(2.5rem, 5vw, 4rem) 1.25rem",
        background: "linear-gradient(180deg, #111111 0%, #1c1412 100%)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-120px",
          right: "-80px",
          width: "320px",
          height: "320px",
          background: "radial-gradient(circle, rgba(229,85,60,0.35), transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "1.6rem",
          }}
        >
          <div>
            <p
              style={{
                color: "var(--color-primary)",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontSize: "0.8rem",
                marginBottom: "0.5rem",
              }}
            >
              Upcoming Events
            </p>
            <h2
              style={{
                fontSize: "clamp(1.7rem, 4vw, 2.3rem)",
                fontWeight: 700,
                margin: 0,
              }}
            >
              Join us. Support the movement.
            </h2>
          </div>

          {slides.length > 1 && (
          <div style={{ display: "flex", gap: "0.55rem" }}>
            <button
              type="button"
              aria-label="Previous event"
              onClick={() => {
                paginate(-1);
                pauseTemporarily();
              }}
              style={navBtn}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              aria-label="Next event"
              onClick={() => {
                paginate(1);
                pauseTemporarily();
              }}
              style={navBtn}
            >
              <ChevronRight size={20} />
            </button>
          </div>
          )}
        </div>

        <div
          style={{
            position: "relative",
            borderRadius: "1.4rem",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(255,255,255,0.03)",
            minHeight: "420px",
          }}
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={slide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 1fr)",
                gap: 0,
              }}
              className="events-rcs-grid"
            >
              <div style={{ position: "relative", minHeight: "420px" }}>
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 55vw"
                  style={{ objectFit: "cover" }}
                  priority={safeIndex === 0}
                />
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(90deg, rgba(0,0,0,0.15), rgba(0,0,0,0.45))",
                  }}
                />
              </div>

              <div
                style={{
                  padding: "clamp(1.6rem, 3vw, 2.4rem)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <p
                  style={{
                    color: "var(--color-primary)",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontSize: "0.78rem",
                    marginBottom: "0.7rem",
                  }}
                >
                  {slide.eyebrow}
                </p>
                <h3
                  style={{
                    fontSize: "clamp(1.45rem, 3.5vw, 2rem)",
                    fontWeight: 700,
                    marginBottom: "0.45rem",
                    lineHeight: 1.25,
                  }}
                >
                  {slide.title}
                </h3>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    fontWeight: 500,
                    marginBottom: "1rem",
                    lineHeight: 1.5,
                  }}
                >
                  {slide.theme}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                    marginBottom: "1.1rem",
                    color: "rgba(255,255,255,0.8)",
                    fontSize: "0.95rem",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                    <Calendar size={16} color="var(--color-primary)" />
                    {slide.date}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                    <MapPin size={16} color="var(--color-primary)" />
                    {slide.venue}
                  </span>
                </div>

                <p
                  style={{
                    color: "rgba(255,255,255,0.82)",
                    lineHeight: 1.75,
                    marginBottom: "1.5rem",
                    fontSize: "0.98rem",
                  }}
                >
                  {slide.summary}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  {slide.primaryCta.external ? (
                    <a
                      href={slide.primaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={primaryBtn}
                    >
                      {slide.primaryCta.icon}
                      {slide.primaryCta.label}
                    </a>
                  ) : (
                    <Link href={slide.primaryCta.href} style={primaryBtn}>
                      {slide.primaryCta.icon}
                      {slide.primaryCta.label}
                    </Link>
                  )}

                  {slide.secondaryCta.external ? (
                    <a
                      href={slide.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={secondaryBtn}
                    >
                      {slide.secondaryCta.icon}
                      {slide.secondaryCta.label}
                    </a>
                  ) : (
                    <Link href={slide.secondaryCta.href} style={secondaryBtn}>
                      {slide.secondaryCta.icon}
                      {slide.secondaryCta.label}
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {slides.length > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.55rem",
            marginTop: "1.2rem",
          }}
        >
          {slides.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Go to ${item.title}`}
              onClick={() => {
                setIndex([i, i > safeIndex ? 1 : -1]);
                pauseTemporarily();
              }}
              style={{
                width: i === safeIndex ? "28px" : "10px",
                height: "10px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                background:
                  i === safeIndex ? "var(--color-primary)" : "rgba(255,255,255,0.28)",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          :global(.events-rcs-grid) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

const navBtn = {
  width: "42px",
  height: "42px",
  borderRadius: "50%",
  border: "1px solid rgba(255,255,255,0.2)",
  background: "rgba(255,255,255,0.06)",
  color: "#fff",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
};

const primaryBtn = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.45rem",
  padding: "0.8rem 1.35rem",
  backgroundColor: "var(--color-primary)",
  color: "#fff",
  borderRadius: "999px",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "0.95rem",
};

const secondaryBtn = {
  display: "inline-flex",
  alignItems: "center",
  gap: "0.45rem",
  padding: "0.8rem 1.35rem",
  border: "2px solid rgba(255,255,255,0.7)",
  color: "#fff",
  borderRadius: "999px",
  textDecoration: "none",
  fontWeight: 600,
  fontSize: "0.95rem",
  background: "transparent",
};
