"use client";

import Link from "next/link";
import {
  GraduationCap,
  ClipboardCheck,
  HandCoins,
  Handshake,
  Landmark,
  Users,
  Sparkles,
  Mail,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import StaggerGrid, { StaggerItem } from "@/components/ui/StaggerGrid";

const focusAreas = [
  {
    icon: <GraduationCap size={26} />,
    title: "A Stronger Childcare Workforce",
    text: "Childcare workers are at the heart of the system. We are working to strengthen training, certification, professional development and recognition so that childcare workers can build better careers while children receive better care.",
  },
  {
    icon: <ClipboardCheck size={26} />,
    title: "Registration & Quality Assurance",
    text: "A stronger sector needs to know who is providing childcare and where they are working. We are exploring digital solutions to support the registration and professionalisation of childcare workers, providers and agencies—and ultimately strengthen licensing, quality assurance and accountability.",
  },
  {
    icon: <HandCoins size={26} />,
    title: "Financially Stronger Providers",
    text: "Quality childcare cannot be built on financially fragile providers. We are developing pathways that can connect childcare workers and small childcare businesses to appropriate financial services, including insurance and credit, helping them manage risk and build sustainable enterprises.",
  },
  {
    icon: <Handshake size={26} />,
    title: "One Ecosystem, One Conversation",
    text: "Childcare touches everyone. That is why CAC Uganda brings different parts of the ecosystem together—from government and childcare providers to parents, communities, businesses, civil society, researchers and development partners. The goal is simple: stop working in silos and start building the system together.",
  },
];

const approachPillars = [
  {
    icon: <Landmark size={22} />,
    label: "Government-led",
  },
  {
    icon: <Users size={22} />,
    label: "Ecosystem-designed",
  },
  {
    icon: <Sparkles size={22} />,
    label: "Evidence-driven",
  },
  {
    icon: <Handshake size={22} />,
    label: "Locally owned",
  },
];

export default function UgandaPage() {
  return (
    <main style={{ overflowX: "hidden" }}>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          width: "100%",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#fff",
          backgroundImage:
            "linear-gradient(180deg, rgba(15,15,15,0.72), rgba(229,85,60,0.42)), url('/photos/flickr-37.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "6.5rem 1.5rem 4.5rem",
        }}
      >
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p
            style={{
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontSize: "0.82rem",
              marginBottom: "0.9rem",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            Uganda
          </p>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: "1.2rem",
            }}
          >
            Building a Childcare System That Works
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.92)",
              maxWidth: "760px",
              margin: "0 auto",
            }}
          >
            Uganda has taken an important step forward with the Early Childhood
            Care and Education (ECCE) Policy 2025. Now comes the exciting part:
            turning policy into action.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section
        style={{
          maxWidth: "920px",
          margin: "0 auto",
          padding: "clamp(3.2rem, 6vw, 5rem) 1.5rem",
        }}
      >
        <Reveal>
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
            Collaborative Action for Childcare
          </p>
          <h2
            style={{
              fontSize: "clamp(1.7rem, 4vw, 2.3rem)",
              fontWeight: 700,
              marginBottom: "1.1rem",
              lineHeight: 1.25,
            }}
          >
            From Policy to Action
          </h2>
          <p style={{ fontSize: "1.05rem", lineHeight: 1.85, color: "#444", marginBottom: "1.2rem" }}>
            Through Collaborative Action for Childcare (CAC) in Uganda, we are
            bringing together government, childcare providers, communities,
            businesses, development partners and other stakeholders to help
            build a childcare system that works—for children, families and the
            people who care for them.
          </p>
          <p style={{ fontSize: "1.05rem", lineHeight: 1.85, color: "#555", margin: 0 }}>
            Good policy needs good systems behind it. Our work in Uganda focuses
            on practical solutions that can help move childcare from a largely
            fragmented service into a professional, accessible and sustainable
            national system.
          </p>
        </Reveal>
      </section>

      {/* Focus areas */}
      <section
        style={{
          background: "linear-gradient(180deg, #fff7f4 0%, #ffffff 100%)",
          padding: "clamp(3rem, 6vw, 5rem) 1.5rem",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <p
              style={{
                color: "var(--color-primary)",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                fontSize: "0.8rem",
                marginBottom: "0.75rem",
                textAlign: "center",
              }}
            >
              What we are building
            </p>
            <h2
              style={{
                fontSize: "clamp(1.7rem, 4vw, 2.3rem)",
                fontWeight: 700,
                marginBottom: "2.4rem",
                textAlign: "center",
              }}
            >
              Practical priorities for Uganda&apos;s childcare system
            </h2>
          </Reveal>

          <StaggerGrid
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {focusAreas.map((item) => (
              <StaggerItem key={item.title}>
                <article
                  style={{
                    height: "100%",
                    padding: "1.8rem 1.6rem",
                    borderRadius: "1.2rem",
                    background: "#fff",
                    border: "1px solid var(--color-border)",
                    boxShadow: "0 14px 36px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      backgroundColor: "rgba(229,85,60,0.12)",
                      color: "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1rem",
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: 650,
                      marginBottom: "0.7rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.98rem", lineHeight: 1.75, color: "#555", margin: 0 }}>
                    {item.text}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Approach */}
      <section
        style={{
          padding: "clamp(3.2rem, 6vw, 5.2rem) 1.5rem",
          background: "linear-gradient(180deg, #111, #1a1a1a)",
          color: "#fff",
        }}
      >
        <div style={{ maxWidth: "980px", margin: "0 auto" }}>
          <Reveal>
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
              Our Approach
            </p>
            <h2
              style={{
                fontSize: "clamp(1.7rem, 4vw, 2.35rem)",
                fontWeight: 700,
                marginBottom: "1.2rem",
                lineHeight: 1.25,
              }}
            >
              Government-led. Ecosystem-designed. Evidence-driven. Locally owned.
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.85,
                color: "rgba(255,255,255,0.88)",
                marginBottom: "1.2rem",
              }}
            >
              Our Collaborative Action for Childcare in Uganda is developed on
              the tested belief that a country&apos;s childcare ecosystem should
              be shaped by that country&apos;s priorities, its institutions and
              its experience, while benefiting from learning and innovation from
              across Africa and beyond.
            </p>
            <p
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.85,
                color: "rgba(255,255,255,0.88)",
                marginBottom: "2.2rem",
              }}
            >
              We stay true to our ethos: governments in the lead and all actors
              working together to support the government&apos;s vision for its
              children.
            </p>
          </Reveal>

          <StaggerGrid
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1rem",
            }}
          >
            {approachPillars.map((item) => (
              <StaggerItem key={item.label}>
                <div
                  style={{
                    padding: "1.2rem 1rem",
                    borderRadius: "1rem",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      margin: "0 auto 0.75rem",
                      backgroundColor: "rgba(229,85,60,0.18)",
                      color: "var(--color-primary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.icon}
                  </div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: "0.98rem" }}>
                    {item.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "4.5rem 1.5rem",
          textAlign: "center",
          background: "#fff",
        }}
      >
        <Reveal>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 4vw, 2.1rem)",
              fontWeight: 700,
              color: "var(--color-primary)",
              marginBottom: "0.9rem",
            }}
          >
            Partner with CAC Uganda
          </h2>
          <p
            style={{
              maxWidth: "680px",
              margin: "0 auto 1.2rem",
              lineHeight: 1.75,
              color: "#555",
            }}
          >
            Help turn Uganda&apos;s ECCE Policy 2025 into a childcare system that
            works for children, families and the workforce that cares for them.
          </p>
          <p
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              margin: "0 auto 1.8rem",
              color: "#444",
              fontSize: "1.05rem",
            }}
          >
            <Mail size={18} color="var(--color-primary)" />
            <a
              href="mailto:CAC.Uganda@uthabitiafrica.org"
              style={{
                color: "var(--color-primary)",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              CAC.Uganda@uthabitiafrica.org
            </a>
          </p>
          <div
            style={{
              display: "flex",
              gap: "0.9rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="mailto:CAC.Uganda@uthabitiafrica.org"
              style={{
                padding: "0.85rem 1.8rem",
                backgroundColor: "var(--color-primary)",
                color: "#fff",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Contact Us
            </a>
            <Link
              href="https://cac.uthabitiafrica.org"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.85rem 1.8rem",
                border: "2px solid var(--color-primary)",
                color: "var(--color-primary)",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Explore CAC
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
