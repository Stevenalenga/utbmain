"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Briefcase,
  MapPin,
  Calendar,
  Clock,
  Mail,
  ChevronDown,
  Users,
} from "lucide-react";
import { careersIntro, openRoles } from "@/lib/careers";

export default function CareersPage() {
  const [openSlug, setOpenSlug] = useState(openRoles[0]?.slug || null);

  return (
    <div style={{ overflowX: "hidden" }}>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          width: "100%",
          minHeight: "55vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          backgroundImage:
            "linear-gradient(180deg, rgba(23,24,26,0.72), rgba(31,78,95,0.5)), url('/photos/flickr-25.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "6rem 1.5rem 4rem",
        }}
      >
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <p
            style={{
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontSize: "0.8rem",
              marginBottom: "0.85rem",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            We are hiring
          </p>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3rem)",
              fontWeight: 700,
              marginBottom: "1rem",
            }}
          >
            {careersIntro.title}
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.75,
              color: "rgba(255,255,255,0.92)",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            {careersIntro.subtitle}
          </p>
        </div>
      </section>

      {/* Open roles */}
      <section
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "clamp(3rem, 6vw, 5rem) 1.5rem",
        }}
      >
        <p
          style={{
            color: "var(--color-primary)",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontSize: "0.8rem",
            marginBottom: "0.75rem",
          }}
        >
          Open positions
        </p>
        <h2
          style={{
            fontSize: "clamp(1.7rem, 4vw, 2.2rem)",
            fontWeight: 700,
            marginBottom: "0.75rem",
          }}
        >
          Current opportunities
        </h2>
        <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: "720px" }}>
          Explore roles that contribute to strengthening childcare systems and
          delivering high-impact programmes across Africa.
        </p>

        <div style={{ display: "grid", gap: "1.25rem" }}>
          {openRoles.map((role) => {
            const isOpen = openSlug === role.slug;
            return (
              <article
                key={role.slug}
                id={role.slug}
                style={{
                  borderRadius: "1.2rem",
                  border: "1px solid var(--color-border)",
                  background: "#fff",
                  boxShadow: "0 14px 36px rgba(0,0,0,0.06)",
                  overflow: "hidden",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenSlug(isOpen ? null : role.slug)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    padding: "1.5rem 1.6rem",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "1rem",
                    alignItems: "flex-start",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        color: "var(--color-primary)",
                        fontWeight: 600,
                        fontSize: "0.82rem",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        marginBottom: "0.55rem",
                      }}
                    >
                      <Briefcase size={16} />
                      {role.type}
                    </div>
                    <h3
                      style={{
                        fontSize: "clamp(1.25rem, 3vw, 1.55rem)",
                        fontWeight: 700,
                        marginBottom: "0.65rem",
                        color: "#111",
                      }}
                    >
                      {role.title}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.85rem 1.25rem",
                        color: "#666",
                        fontSize: "0.92rem",
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                        <MapPin size={15} /> {role.location}
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                        <Clock size={15} /> Start: {role.start}
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                        <Calendar size={15} /> Deadline: {role.deadline}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    size={22}
                    color="#888"
                    style={{
                      flexShrink: 0,
                      marginTop: "0.35rem",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                      transition: "transform 0.25s ease",
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: "0 1.6rem 1.8rem",
                      borderTop: "1px solid #f0f0f0",
                    }}
                  >
                    <p style={{ marginTop: "1.4rem", lineHeight: 1.8, color: "#444" }}>
                      {role.summary}
                    </p>
                    <p style={{ marginTop: "1rem", lineHeight: 1.8, color: "#555" }}>
                      {role.context}
                    </p>

                    <h4
                      style={{
                        marginTop: "1.8rem",
                        marginBottom: "0.75rem",
                        color: "var(--color-primary)",
                        fontSize: "1.05rem",
                      }}
                    >
                      Key Responsibilities
                    </h4>
                    <ul style={{ paddingLeft: "1.2rem", lineHeight: 1.8, color: "#444", margin: 0 }}>
                      {role.responsibilities.map((item) => (
                        <li key={item} style={{ marginBottom: "0.45rem" }}>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <h4
                      style={{
                        marginTop: "1.8rem",
                        marginBottom: "0.75rem",
                        color: "var(--color-primary)",
                        fontSize: "1.05rem",
                      }}
                    >
                      Requirements
                    </h4>
                    <ul style={{ paddingLeft: "1.2rem", lineHeight: 1.8, color: "#444", margin: 0 }}>
                      {role.requirements.map((item) => (
                        <li key={item} style={{ marginBottom: "0.45rem" }}>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div
                      style={{
                        marginTop: "1.8rem",
                        padding: "1.3rem 1.4rem",
                        borderRadius: "1rem",
                        background: "linear-gradient(135deg, #fff7f4, #ffffff)",
                        border: "1px solid #f3e0da",
                      }}
                    >
                      <p style={{ lineHeight: 1.75, color: "#444", marginBottom: "1rem" }}>
                        {role.closing}
                      </p>
                      <p style={{ fontWeight: 600, marginBottom: "0.35rem", color: "#222" }}>
                        How to Apply
                      </p>
                      <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "1.1rem" }}>
                        Send your CV and a brief cover letter to{" "}
                        <a
                          href={`mailto:${role.applyEmail}?subject=${encodeURIComponent(
                            `Application: ${role.title}`
                          )}`}
                          style={{ color: "var(--color-primary)", fontWeight: 600 }}
                        >
                          {role.applyEmail}
                        </a>
                        . Deadline: <strong>{role.deadline}</strong>. Only shortlisted
                        candidates will be contacted.
                      </p>
                      <a
                        href={`mailto:${role.applyEmail}?subject=${encodeURIComponent(
                          `Application: ${role.title}`
                        )}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          padding: "0.85rem 1.6rem",
                          backgroundColor: "var(--color-primary)",
                          color: "#fff",
                          borderRadius: "999px",
                          textDecoration: "none",
                          fontWeight: 600,
                        }}
                      >
                        <Mail size={18} />
                        Apply now
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "4.5rem 1.5rem",
          textAlign: "center",
          background: "linear-gradient(180deg, #111, #1a1a1a)",
          color: "#fff",
        }}
      >
        <Users size={36} color="var(--color-primary)" style={{ marginBottom: "1rem" }} />
        <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2rem)", fontWeight: 700, marginBottom: "0.85rem" }}>
          Don&apos;t see the right role?
        </h2>
        <p
          style={{
            maxWidth: "620px",
            margin: "0 auto 1.8rem",
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          We welcome expressions of interest from professionals passionate about
          childcare systems, programmes and partnerships across Africa.
        </p>
        <Link
          href="/partner-connect"
          style={{
            display: "inline-block",
            padding: "0.85rem 1.8rem",
            backgroundColor: "var(--color-primary)",
            color: "#fff",
            borderRadius: "999px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Get in touch
        </Link>
      </section>
    </div>
  );
}
