import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import PathwayGrid from "@/components/site/PathwayGrid";
import CtaBand from "@/components/site/CtaBand";
import { home, partnerBrands } from "@/lib/siteContent";
import PartnerLogos from "@/components/site/PartnerLogos";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "Home",
  description: home.lede,
};

export default function HomePage() {
  return (
    <>
      <PageHero
        kicker={home.kicker}
        title={home.title}
        lede={home.lede}
        image={photos.hero}
        actions={[
          { ...home.primaryCta, variant: "primary" },
          { ...home.secondaryCta, variant: "secondary" },
        ]}
      />

      <Section id="pathways" eyebrow={home.pathwayIntro.eyebrow} title={home.pathwayIntro.title} lede={home.pathwayIntro.lede}>
        <PathwayGrid />
      </Section>

      <Section eyebrow="Impact at a glance" title={home.metricsTitle} tone="band-alt">
        <div className="grid-4">
          {home.metrics.map((metric) => (
            <article key={metric.value} className="metric">
              <strong>{metric.value}</strong>
              <p>{metric.label}</p>
            </article>
          ))}
        </div>
        <div className="decade-strip">
          {home.decade.map((item) => (
            <span key={item.label}>
              <strong>{item.value}</strong> {item.label}
            </span>
          ))}
        </div>
      </Section>

      <Section eyebrow={home.ecosystem.eyebrow} title={home.ecosystem.title}>
        <div className="split-note">
          <div>
            <p className="lede" style={{ marginTop: 0 }}>{home.ecosystem.body}</p>
            <div className="grid-2" style={{ marginTop: "1.25rem" }}>
              {home.ecosystem.arms.map((arm) => (
                <article key={arm.title} className="card">
                  <h3>{arm.title}</h3>
                  <p>{arm.body}</p>
                  <div className="btn-row">
                    <Link className="btn btn-secondary" href={arm.href}>Learn more</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <aside className="conviction">
            <p className="kicker">Guided by UCEI</p>
            <p>{home.ecosystem.ucei}</p>
          </aside>
        </div>
        <PartnerLogos brands={partnerBrands} />
        <div className="btn-row">
          <Link className="btn btn-primary" href={home.ecosystem.cta.href}>{home.ecosystem.cta.label}</Link>
        </div>
      </Section>

      <Section eyebrow={home.focus.eyebrow} title={home.focus.title} tone="band-wash">
        <div className="grid-2">
          {home.focus.items.map((item, index) => (
            <article key={item.title} className="card">
              <span className="index-num">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        title={home.close.title}
        body={home.close.body}
        actions={[home.close.primary, home.close.secondary]}
      />
    </>
  );
}
