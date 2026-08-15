"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Coffee,
  Gift,
  Globe2,
  UserCheck,
  Wallet,
  Users,
  Users2,
  User,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import StaggerGrid, { StaggerItem } from "@/components/ui/StaggerGrid";
import { photos, foundationImpactStrip } from "@/lib/photos";

export default function UAFoundationPage() {
  const featuredFocus = [
    {
      icon: <UserCheck size={28} />,
      title: "Workforce Development",
      text: "Offering skills training, mentorship, and career pathways, particularly empowering women to succeed in the workforce.",
      image: photos.workforce,
    },
    {
      icon: <Users size={28} />,
      title: "Women's Economic Empowerment",
      text: "Fostering entrepreneurship, leadership, and decision-making opportunities for women to drive community impact.",
      image: photos.womenEmpowerment,
    },
    {
      icon: <Users2 size={28} />,
      title: "Community Empowerment",
      text: "Supporting initiatives that enhance education, self-sufficiency, and holistic well-being in underserved communities.",
      image: photos.communityFocus,
    },
    {
      icon: <Wallet size={28} />,
      title: "Financial Inclusion",
      text: "Expanding access to financial services, literacy programs, and support for women-led enterprises.",
      image: photos.financialInclusion,
    },
  ];

  const moreFocus = [
    {
      icon: <Coffee size={28} />,
      title: "Food Security",
      text: "Providing nutritious meals and essential food supplies to vulnerable households to ensure health and resilience.",
    },
    {
      icon: <Gift size={28} />,
      title: "Basic Needs Provision",
      text: "Supplying play and sleeping items, including mattresses and household essentials, to improve family well-being.",
    },
    {
      icon: <Globe2 size={28} />,
      title: "Climate Action",
      text: "Promoting sustainable practices, community-based conservation, and climate-resilient initiatives.",
    },
  ];

  const governance = [
    {
      icon: <User size={28} />,
      title: "Independent Board",
      text: "Comprised of experts in social development, finance, and community empowerment, providing objective guidance on all Foundation activities.",
    },
    {
      icon: <Wallet size={28} />,
      title: "Strategic Oversight",
      text: "The Board sets priorities, approves initiatives, and monitors progress to maximize the impact of our programs.",
    },
    {
      icon: <Globe2 size={28} />,
      title: "Transparent Operations",
      text: "Ensures responsible use of grants and resources, with clear reporting and compliance with regulatory standards.",
    },
    {
      icon: <UserCheck size={28} />,
      title: "Connection to Advisory Services",
      text: "Although established by Uthabiti Africa Advisory Services, the Foundation operates independently, safeguarding mission integrity and decision-making autonomy.",
    },
  ];

  return (
    <main style={{ backgroundColor: "#fafafa", color: "#111", overflowX: "hidden" }}>
      {/* Hero Section */}
      <section
        style={{
          position: "relative",
          minHeight: "80vh",
          padding: "7rem 1.5rem",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-white)",
          overflow: "hidden",
        }}
      >
        <motion.div
          aria-hidden
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: "easeOut" }}
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(rgba(0,0,0,0.55), rgba(229,85,60,0.25)), url('${photos.foundationHero.src}') center/cover no-repeat`,
            zIndex: 0,
          }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "800px" }}>
          <motion.h1
            initial={{ opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(2.4rem, 5vw, 3rem)",
              fontWeight: 700,
              marginBottom: "1rem",
            }}
          >
            Uthabiti Africa Foundation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "1.125rem",
              lineHeight: 1.7,
              color: "#e6e6e6",
              maxWidth: "700px",
              margin: "0 auto",
            }}
          >
            Quality, Affordable Childcare for All — advancing community programmes
            that empower women and marginalized groups across Africa.
          </motion.p>
        </div>
      </section>

      {/* About Section */}
      <section
        style={{
          padding: "clamp(3.5rem, 6vw, 5.5rem) 1.5rem",
          maxWidth: "1100px",
          margin: "auto",
        }}
      >
        <div
          className="foundation-about"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.05fr",
            gap: "2.5rem",
            alignItems: "center",
          }}
        >
          <Reveal>
            <h2 style={{ color: "var(--color-primary)", marginBottom: "1rem" }}>
              About the Foundation
            </h2>
            <p style={{ lineHeight: 1.8, fontSize: "1.05rem", marginBottom: "1.2rem", color: "#444" }}>
              Uthabiti Africa Advisory Services established Uthabiti Africa Foundation
              to pursue grant funding and implement programs that empower communities
              across Africa. With a special focus on women and marginalized groups,
              the Foundation fosters sustainable development, promotes economic
              opportunity, and drives social change.
            </p>
            <p style={{ lineHeight: 1.8, fontSize: "1.05rem", color: "#555", margin: 0 }}>
              Through food security, workforce development, financial inclusion, and
              community empowerment, we translate the broader Uthabiti mission into
              tangible support for families and childcare ecosystems.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "1.2rem",
                overflow: "hidden",
                boxShadow: "0 18px 45px rgba(0,0,0,0.1)",
              }}
            >
              <Image
                src={photos.foundationAbout.src}
                alt={photos.foundationAbout.alt}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
          </Reveal>
        </div>

        <style jsx>{`
          @media (max-width: 900px) {
            .foundation-about {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>

      {/* Focus Areas with imagery */}
      <section
        style={{
          padding: "clamp(3rem, 5vw, 5rem) 1.5rem",
          maxWidth: "1100px",
          margin: "auto",
        }}
      >
        <Reveal>
          <h2 style={{ color: "var(--color-primary)", marginBottom: "0.75rem" }}>
            Our Focus Areas
          </h2>
          <p style={{ maxWidth: "720px", lineHeight: 1.7, color: "#555", marginBottom: "2.2rem" }}>
            Programme priorities that advance wellbeing, livelihoods, and resilience
            for women, children, and communities.
          </p>
        </Reveal>

        <StaggerGrid
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
            marginBottom: "1.8rem",
          }}
        >
          {featuredFocus.map((item, i) => (
            <StaggerItem key={i}>
              <article
                style={{
                  borderRadius: "1.2rem",
                  overflow: "hidden",
                  backgroundColor: "#fff",
                  border: "1px solid #eee",
                  boxShadow: "0 10px 26px rgba(0,0,0,0.05)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ position: "relative", aspectRatio: "16 / 10", overflow: "hidden" }}>
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: "1.4rem 1.5rem 1.6rem" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      backgroundColor: "var(--color-primary)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "0.85rem",
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3 style={{ fontWeight: 600, marginBottom: "0.5rem" }}>{item.title}</h3>
                  <p style={{ fontSize: "0.95rem", lineHeight: 1.65, color: "#555", margin: 0 }}>
                    {item.text}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <StaggerGrid
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.4rem",
          }}
        >
          {moreFocus.map((item, i) => (
            <StaggerItem key={i}>
              <div
                style={{
                  padding: "1.7rem",
                  borderRadius: "1.2rem",
                  backgroundColor: "#fff",
                  border: "1px solid #eee",
                  boxShadow: "0 10px 26px rgba(0,0,0,0.05)",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    width: "46px",
                    height: "46px",
                    borderRadius: "50%",
                    backgroundColor: "var(--color-primary)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "0.9rem",
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontWeight: 600, marginBottom: "0.5rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.65, color: "#555", margin: 0 }}>
                  {item.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Impact in pictures */}
      <section
        style={{
          padding: "clamp(3rem, 5vw, 4.5rem) 1.5rem",
          background: "linear-gradient(180deg, #fff7f4 0%, #ffffff 100%)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <h2 style={{ color: "var(--color-primary)", marginBottom: "0.75rem", textAlign: "center" }}>
              Impact in Pictures
            </h2>
            <p
              style={{
                maxWidth: "680px",
                margin: "0 auto 2rem",
                textAlign: "center",
                lineHeight: 1.7,
                color: "#555",
              }}
            >
              Moments from convenings, leadership forums, and community partnerships
              that bring the Foundation&apos;s mission to life.
            </p>
          </Reveal>

          <StaggerGrid
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1rem",
            }}
          >
            {foundationImpactStrip.map((photo) => (
              <StaggerItem key={photo.src}>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 3",
                    borderRadius: "1rem",
                    overflow: "hidden",
                    border: "1px solid #eee",
                    boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Governance & Leadership */}
      <section
        style={{
          padding: "5rem 1.5rem",
          backgroundColor: "#111",
          color: "#fff",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "auto" }}>
          <Reveal>
            <h2 style={{ color: "var(--color-primary)", marginBottom: "2rem" }}>
              Governance & Leadership
            </h2>
          </Reveal>

          <StaggerGrid
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.8rem",
            }}
          >
            {governance.map((item, i) => (
              <StaggerItem key={i}>
                <div
                  style={{
                    padding: "2rem",
                    borderRadius: "1.2rem",
                    backgroundColor: "#222",
                    border: "1px solid #333",
                    boxShadow: "0 10px 26px rgba(0,0,0,0.1)",
                    height: "100%",
                  }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      borderRadius: "50%",
                      backgroundColor: "var(--color-primary)",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "1rem",
                    }}
                  >
                    {item.icon}
                  </div>
                  <h3 style={{ fontWeight: 600, marginBottom: "0.5rem" }}>{item.title}</h3>
                  <p style={{ fontSize: "0.95rem", lineHeight: 1.65, margin: 0, color: "#ddd" }}>
                    {item.text}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Call to Action */}
      <section
        style={{
          padding: "5.5rem 1.5rem",
          textAlign: "center",
          color: "#fff",
          backgroundImage: `linear-gradient(180deg, rgba(15,15,15,0.72), rgba(229,85,60,0.5)), url('${photos.foundationCta.src}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal>
          <h2 style={{ color: "#fff", marginBottom: "1rem", fontSize: "clamp(1.8rem, 4vw, 2.3rem)" }}>
            Get Involved
          </h2>
          <p style={{ maxWidth: "750px", margin: "0 auto 2.5rem", lineHeight: 1.7, color: "rgba(255,255,255,0.92)" }}>
            Support our mission and help us expand our impact across Africa.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link
              href="/contact"
              style={{
                padding: "0.85rem 2rem",
                backgroundColor: "var(--color-primary)",
                color: "#fff",
                borderRadius: "999px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Contact Us
            </Link>
            <Link
              href="/donate"
              style={{
                padding: "0.85rem 2rem",
                border: "2px solid #fff",
                color: "#fff",
                borderRadius: "999px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Make a Donation
            </Link>
            <Link
              href="/contact"
              style={{
                padding: "0.85rem 2rem",
                backgroundColor: "rgba(255,255,255,0.15)",
                color: "#fff",
                borderRadius: "999px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Partner With Us
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
