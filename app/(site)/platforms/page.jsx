"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const PLATFORM_URL =
  process.env.NEXT_PUBLIC_UTHABITI_PLATFORM_URL || 'http://localhost:3010'
const PLATFORM_JOIN = `${PLATFORM_URL.replace(/\/$/, '')}/signup?from=utbmain`
const MAMAPLUS_JOIN = 'https://mamaplus.co.ke/join-network'

const movement = [
  {
    title: "Collaborative Action for Childcare (CAC)",
    description:
      "Pan-African movement engine — conferences, policy, coalitions, research, and network-building.",
    href: "https://cac.uthabitiafrica.org",
    logo: "/logos/cac-logo.png",
    status: "Live",
  },
  {
    title: "Africa Childcare Forum (ACF)",
    description:
      "Flagship continental convening shaping childcare systems across Africa.",
    href: "https://acf.uthabitiafrica.org",
    logo: null,
    status: "Live",
  },
  {
    title: "Network for Women in Childcare",
    description:
      "Amplifying women’s leadership through advocacy, peer learning, and professional development.",
    href: "https://networkforwomeninchildcare.org",
    logo: "/logos/NWC-logo.png",
    status: "Live",
  },
];

const service = [
  {
    title: "MamaPlus Platform",
    description:
      "Digital foundation — caregiver training, marketplace, and LMS for the care economy stack.",
    href: "https://mamaplus.co.ke",
    logo: "/logos/mamaplus-logo.png",
    status: "Live",
    cta: { label: "Open MamaPlus", href: "https://mamaplus.co.ke" },
  },
  {
    title: "Uthabiti Platform",
    description:
      "Central Care Economy hub — one identity for Network, CareProtect, and SACCO after signup on any sister site.",
    href: PLATFORM_JOIN,
    logo: null,
    status: "Live",
    cta: { label: "Enter Platform", href: PLATFORM_JOIN },
  },
  {
    title: "CareProtect Micro-Insurance",
    description:
      "Protection layer for caregivers and children. Membership unlocks a platform entitlement; insurer underwriting connects next.",
    href: PLATFORM_JOIN,
    logo: null,
    status: "Gated via membership",
  },
  {
    title: "Collaborative SACCO",
    description:
      "Independent financial entity for savings and credit. Access opens through platform membership (separate SACCO contributions).",
    href: PLATFORM_JOIN,
    logo: "/logos/sacco-logo.png",
    status: "Gated via membership",
  },
];

export default function PlatformsPage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <main style={{ padding: "5rem 1.5rem 4rem", maxWidth: "1100px", margin: "0 auto" }}>
      <section
        style={{
          textAlign: "center",
          marginBottom: "3.5rem",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s ease",
        }}
      >
        <p
          style={{
            color: "var(--color-primary)",
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontSize: "0.85rem",
            marginBottom: "0.75rem",
          }}
        >
          Care Economy Ecosystem
        </p>
        <h1
          style={{
            fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
            fontWeight: 800,
            color: "#1a1a1a",
            marginBottom: "1rem",
          }}
        >
          Our Platforms
        </h1>
        <p
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            color: "#555",
            fontSize: "1.05rem",
            lineHeight: 1.7,
          }}
        >
          Two engines, one mission: the Movement Engine builds coalitions and policy,
          while the Service Engine delivers identity, membership, protection, and financial
          inclusion — with MamaPlus as the shared caregiver gateway.
        </p>
        <div style={{ marginTop: "1.75rem", display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href={PLATFORM_JOIN} style={btnPrimary}>
            Join Caregiver Network
          </Link>
          <Link href="/contact" style={btnOutline}>
            Partner With Us
          </Link>
        </div>
      </section>

      <EngineSection
        title="Movement Engine"
        subtitle="Ecosystem building, convening, and policy influence"
        items={movement}
        visible={visible}
      />

      <EngineSection
        title="Service Engine"
        subtitle="Identity, membership, protection, and financial inclusion"
        items={service}
        visible={visible}
      />

      <section
        style={{
          marginTop: "3rem",
          padding: "1.75rem",
          borderRadius: "1.2rem",
          background: "#f8f8f8",
          border: "1px solid #eee",
        }}
      >
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.5rem" }}>
          Staff Portal
        </h2>
        <p style={{ color: "#666", lineHeight: 1.6, marginBottom: "1rem" }}>
          Internal operations for Uthabiti staff (expenses, assets, tasks). Not part of
          caregiver membership or SSO.
        </p>
        <a
          href="https://portal.uthabitiafrica.org"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...btnOutline, display: "inline-block" }}
        >
          Staff Portal →
        </a>
      </section>
    </main>
  );
}

function EngineSection({ title, subtitle, items, visible }) {
  return (
    <section style={{ marginBottom: "3rem" }}>
      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: 800,
          color: "var(--color-primary)",
          marginBottom: "0.35rem",
        }}
      >
        {title}
      </h2>
      <p style={{ color: "#666", marginBottom: "1.5rem" }}>{subtitle}</p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {items.map((item, i) => (
          <article
            key={item.title}
            style={{
              position: "relative",
              padding: "1.5rem",
              borderRadius: "1.1rem",
              background: "#fff",
              border: "1px solid #e8e8e8",
              boxShadow: "0 12px 30px rgba(0,0,0,0.04)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "all 0.7s ease",
              transitionDelay: `${0.08 + i * 0.06}s`,
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontSize: "0.72rem",
                fontWeight: 700,
                padding: "0.25rem 0.6rem",
                borderRadius: "999px",
                background: "rgba(229,85,60,0.1)",
                color: "var(--color-primary)",
                marginBottom: "0.85rem",
              }}
            >
              {item.status}
            </span>
            {item.logo && (
              <div style={{ marginBottom: "0.75rem" }}>
                <Image
                  src={item.logo}
                  alt={`${item.title} logo`}
                  width={140}
                  height={48}
                  style={{ objectFit: "contain" }}
                />
              </div>
            )}
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.5rem" }}>
              {item.title}
            </h3>
            <p style={{ color: "#555", lineHeight: 1.65, fontSize: "0.95rem", marginBottom: "1rem" }}>
              {item.description}
            </p>
            <Link
              href={item.cta?.href || item.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--color-primary)",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {item.cta?.label || "Open →"}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

const btnPrimary = {
  padding: "0.7rem 1.4rem",
  backgroundColor: "var(--color-primary)",
  color: "#fff",
  borderRadius: "999px",
  textDecoration: "none",
  fontWeight: 600,
};

const btnOutline = {
  padding: "0.65rem 1.3rem",
  border: "2px solid var(--color-primary)",
  color: "var(--color-primary)",
  borderRadius: "999px",
  textDecoration: "none",
  fontWeight: 600,
};
