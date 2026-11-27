import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import CtaBand from "@/components/site/CtaBand";
import { impact } from "@/lib/siteContent";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "Impact & Decade 2035",
  description: impact.lede,
};

export default function ImpactPage() {
  return (
    <>
      <PageHero kicker={impact.kicker} title={impact.title} lede={impact.lede} image={photos.bridge} />

      <Section eyebrow="Reach dashboard" title="Our impact in numbers">
        <div className="grid-4">
          {impact.metrics.map((metric) => (
            <article key={metric.label} className="metric">
              <strong>{metric.value}</strong>
              <p>{metric.label}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Six impact pillars" title={impact.pillarsTitle} tone="band-alt">
        <div className="grid-3">
          {impact.pillars.map((pillar) => (
            <article key={pillar.title} className="card">
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="cases" eyebrow="Field stories" title="Case studies" lede="Two places where policy and training changed the terms of care work.">
        <div className="grid-2">
          {impact.cases.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p><strong>The challenge. </strong>{item.challenge}</p>
              <p><strong>The solution. </strong>{item.solution}</p>
              <p><strong>The outcome. </strong>{item.outcome}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="2026–2035" title={impact.decade.title} tone="band-wash">
        <p className="lede" style={{ marginTop: 0 }}>{impact.decade.body}</p>
        <ul className="plain-list">
          {impact.decade.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </Section>

      <CtaBand title={impact.close.title} actions={[impact.close.primary, impact.close.secondary]} />
    </>
  );
}
