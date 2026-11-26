"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Users,
  Globe2,

  Sparkles,
  Handshake,
  Megaphone,
  Lightbulb,
  Network,
} from "lucide-react";
import { photos, eventsMoments } from "@/lib/photos";

export default function EventsPage() {
  return (
    <main style={{ padding: "0 0 4rem", maxWidth: "100%", margin: "0 auto" }}>

      {/* HERO SECTION */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "4rem",
          padding: "5.5rem 1.5rem 4rem",
          color: "#fff",
          backgroundImage: `linear-gradient(180deg, rgba(15,15,15,0.68), rgba(229,85,60,0.4)), url('${photos.eventsHero.src}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 2.8rem)", fontWeight: 700, color: "#fff" }}>
            Convening Change. Building Systems. Elevating Care.
          </h1>
          <p style={{ maxWidth: "750px", margin: "1rem auto", color: "rgba(255,255,255,0.92)", fontSize: "1.1rem" }}>
            Uthabiti Africa brings together caregivers, policymakers, innovators, and partners
            to transform childcare systems across Africa—through powerful events that drive action,
            learning, and movement building.
          </p>

          <div style={{ marginTop: "2rem", display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="#upcoming" style={btnPrimary}>Explore Upcoming Events</Link>
            <Link href="/contact" style={{ ...btnOutline, borderColor: "#fff", color: "#fff" }}>Partner With Us</Link>
            <Link href="/contact" style={{ ...btnGhost, color: "#fff", borderColor: "rgba(255,255,255,0.45)" }}>Join WiC Network</Link>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.5rem" }}>

      {/* EVENT MOMENTS */}
      <section style={{ marginBottom: "3.5rem" }}>
        <h2 style={sectionTitle}>Moments from Our Convenings</h2>
        <p style={{ ...text, marginBottom: "1.5rem" }}>
          A glimpse of the forums, stakeholder engagements, and learning spaces where Africa&apos;s
          childcare agenda is shaped.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1rem",
          }}
        >
          {eventsMoments.map((photo) => (
            <div
              key={photo.src}
              style={{
                position: "relative",
                aspectRatio: "4 / 3",
                borderRadius: "1rem",
                overflow: "hidden",
                border: "1px solid var(--color-border)",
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
          ))}
        </div>
      </section>

      {/* FEATURED EVENT */}
      <section style={cardSection}>
        <h2 style={sectionTitle}> Featured Event</h2>

        <div style={{ ...card, border: "2px solid var(--color-primary)" }}>
          <h3 style={cardTitle}>Africa Childcare Forum (ACFMombasa2026)</h3>
          <p style={{ ...cardSub, color: "var(--color-primary)", fontWeight: 600, marginBottom: "0.4rem" }}>
            Uniting for Care: Africa&apos;s Call to the World
          </p>
          <h3 style={cardTitle}>13 – 15 October 2026</h3>
          <p style={cardSub}>
            PrideInn Flamingo Beach Resort &amp; Spa, Mombasa · Flagship Continental Convening
          </p>

          <p style={text}>
            The Second Africa Childcare Forum (ACFMombasa2026) builds on the momentum from
            ACFKigali2025 as a continental and global co-learning platform accelerating
            quality, affordable, and inclusive childcare systems across Africa.
          </p>

          <ul style={list}>
            <li>Influence childcare policy across Africa</li>
            <li>Connect with governments and global funders</li>
            <li>Learn from innovative childcare models</li>
            <li>Build partnerships across sectors</li>
            <li>Showcase research, programmes, and innovations</li>
          </ul>

          <div style={{ marginTop: "1.5rem" }}>
            <a
              href="https://acf.uthabitiafrica.org"
              target="_blank"
              rel="noopener noreferrer"
              style={btnPrimary}
            >
              Learn More
            </a>

            <a
              href="https://acf.uthabitiafrica.org/event-register"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...btnOutline, marginLeft: "1rem" }}
            >
              Register Now
            </a>
          </div>
        </div>
      </section>

      {/* OUR EVENTS */}
      <section style={cardSection}>
        <h2 style={sectionTitle}>Our Events</h2>

        <div style={grid}>
          {[
            {
              icon: <Users size={22} />,
              title: "Women in Childcare Forums (WiC)",
              desc: "Grassroots-led convenings amplifying voices of women childcare providers.",
            },
            {
              icon: <Handshake size={22} />,
              title: "Collaborative Action for Childcare Conference",
              desc: "High-level platform for policy dialogue and partnerships.",
            },
            {
              icon: <Sparkles size={22} />,
              title: "Early Childhood Care Festivals",
              desc: "Community-centered events connecting families and caregivers.",
            },
            {
              icon: <Lightbulb size={22} />,
              title: "Technical Workshops & Trainings",
              desc: "Hands-on sessions for workforce and ecosystem strengthening.",
            },
          ].map((item, i) => (
            <div key={i} style={card}>
              <div style={{ marginBottom: "0.8rem", color: "var(--color-primary)" }}>
                {item.icon}
              </div>
              <h3 style={cardTitle}>{item.title}</h3>
              <p style={text}>{item.desc}</p>

              <Link href="/contact" target="_blank" rel="noopener noreferrer" style={link}>
                Learn More →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section id="upcoming" style={cardSection}>
        <h2 style={sectionTitle}>Upcoming Events</h2>

        <div style={grid}>
          {[
            {
              title: "Bungoma Easter Festival",
              date: "3–5 April 2026",
              link: "#",
            },
            {
              title: "Africa Childcare Forum (ACFMombasa2026)",
              date: "13 – 15 October 2026",
              venue: "PrideInn Flamingo Beach Resort & Spa, Mombasa",
              link: "https://acf.uthabitiafrica.org/",
              external: true,
              highlight: true,
            },
            {
              title: "Feeding Hope Initiative",
              date: "November 2026",
              venue: "Early Christmas festival for children",
              link: "/donate",
            },
          ].map((event, i) => (
            <div
              key={i}
              style={{
                ...card,
                border: event.highlight ? "2px solid var(--color-primary)" : "1px solid #eee",
                position: "relative",
              }}
            >
              {event.highlight && (
                <span
                  style={{
                    position: "absolute",
                    top: "12px",
                    right: "12px",
                    background: "var(--color-primary)",
                    color: "#fff",
                    fontSize: "0.7rem",
                    padding: "0.25rem 0.6rem",
                    borderRadius: "999px",
                  }}
                >
                  Featured
                </span>
              )}

              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.8rem" }}>
                <Calendar size={16} color="#888" />
                <span style={{ fontSize: "0.9rem", color: "#888" }}>{event.date}</span>
              </div>

              <h3 style={cardTitle}>{event.title}</h3>
              {event.venue && (
                <p style={{ ...text, marginBottom: "0.75rem", fontSize: "0.92rem" }}>{event.venue}</p>
              )}

              {event.external ? (
                <a href={event.link} target="_blank" rel="noopener noreferrer" style={link}>
                  View Event →
                </a>
              ) : (
                <Link href={event.link} style={link}>
                  View Details →
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link href="#" style={btnPrimary}>
            View Full Events Calendar
          </Link>
        </div> */}
      </section>

      {/* WHY EVENTS MATTER */}
      <section style={cardSection}>
        <h2 style={sectionTitle}>Why Our Events Matter</h2>

        <div style={grid}>
          {[
            { icon: <Megaphone />, title: "Shift Narratives" },
            { icon: <Globe2 />, title: "Strengthen Systems" },
            { icon: <Network />, title: "Build Movements" },
            { icon: <Lightbulb />, title: "Catalyze Innovation" },
          ].map((item, i) => (
            <div key={i} style={miniCard}>
              {item.icon}
              <p style={{ marginTop: "0.5rem", fontWeight: 600 }}>{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PAST EVENTS */}
      <section style={cardSection}>
        <h2 style={sectionTitle}>Past Events Highlights</h2>

        <ul style={list}>
          <li>Policy dialogues</li>
          <li>Roundtables</li>
          <li>Certification pilots</li>
          <li>Network launches</li>
        </ul>

        {/* <Link href="#" style={btnOutline}>View Past Events Gallery</Link> */}
      </section>

      {/* PARTNER */}
      {/* <section style={{ ...cardSection, textAlign: "center" }}>
        <h2 style={sectionTitle}>Partner With Us</h2>
        <p style={text}>Co-create the future of childcare in Africa.</p>

        <div style={{ marginTop: "1.5rem" }}>
          <Link href="/contact" style={btnPrimary}>Become a Partner</Link>
          <Link href="/contact" style={{ ...btnOutline, marginLeft: "1rem" }}>
            Sponsor an Event
          </Link>
        </div>
      </section> */}

      {/* FINAL CTA */}
      <section style={{ textAlign: "center", marginTop: "4rem" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--color-primary)" }}>
          Be part of the movement shaping childcare in Africa.
        </h2>

        <div style={{ marginTop: "2rem", display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
          <Link href="#upcoming" style={btnPrimary}>Attend an Event</Link>
          <Link href="/contact" style={btnOutline}>Join WiC Network</Link>
          <Link href="/contact" style={btnGhost}>Contact Us</Link>
        </div>
      </section>
      </div>
    </main>
  );
}

/* STYLES */
const btnPrimary = {
  padding: "0.8rem 1.6rem",
  backgroundColor: "var(--color-primary)",
  color: "#fff",
  borderRadius: "999px",
  textDecoration: "none",
  fontWeight: 600,
};

const btnOutline = {
  padding: "0.8rem 1.6rem",
  border: "2px solid var(--color-primary)",
  color: "var(--color-primary)",
  borderRadius: "999px",
  textDecoration: "none",
  fontWeight: 600,
};

const btnGhost = {
  padding: "0.8rem 1.6rem",
  color: "#555",
  textDecoration: "none",
  fontWeight: 500,
};

const sectionTitle = {
  fontSize: "2rem",
  fontWeight: 700,
  color: "var(--color-primary)",
  marginBottom: "1.5rem",
};

const cardSection = {
  marginBottom: "4rem",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "1.5rem",
};

const card = {
  backgroundColor: "#fff",
  borderRadius: "1rem",
  padding: "1.5rem",
  boxShadow: "0 12px 30px rgba(0,0,0,0.05)",
};

const miniCard = {
  padding: "1.2rem",
  textAlign: "center",
  borderRadius: "0.8rem",
  background: "#f9f9f9",
};

const cardTitle = {
  fontSize: "1.2rem",
  fontWeight: 600,
  marginBottom: "0.5rem",
};

const cardSub = {
  fontSize: "0.9rem",
  color: "#888",
  marginBottom: "0.8rem",
};

const text = {
  color: "#555",
  lineHeight: 1.7,
};

const list = {
  marginTop: "1rem",
  paddingLeft: "1.2rem",
  color: "#555",
  lineHeight: 1.8,
};

const link = {
  display: "inline-block",
  marginTop: "1rem",
  color: "var(--color-primary)",
  fontWeight: 600,
  textDecoration: "none",
};