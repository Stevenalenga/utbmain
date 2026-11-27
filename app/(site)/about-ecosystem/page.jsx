import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import Button from "@/components/site/Button";
import CtaBand from "@/components/site/CtaBand";
import { about, partnerBrands } from "@/lib/siteContent";
import PartnerLogos from "@/components/site/PartnerLogos";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "About & Institutional Ecosystem",
  description: about.lede,
};

export default function AboutPage() {
  return (
    <>
      <PageHero kicker={about.kicker} title={about.title} lede={about.lede} image={photos.mission}>
        {about.narrative.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="lede">{paragraph}</p>
        ))}
      </PageHero>

      <Section id="mission" eyebrow="Vision, mission, and philosophy" title="What we are here to build">
        <div className="grid-3">
          <article className="card card-petrol">
            <h3>{about.vision.title}</h3>
            <p>{about.vision.body}</p>
          </article>
          <article className="card card-gold">
            <h3>{about.mission.title}</h3>
            <p>{about.mission.body}</p>
          </article>
          <article className="card">
            <h3>{about.philosophy.title}</h3>
            <p><strong>&ldquo;{about.philosophy.quote}&rdquo;</strong></p>
            <p>{about.philosophy.body}</p>
          </article>
        </div>
        <div className="grid-3" style={{ marginTop: "1rem" }}>
          {about.convictions.map((item, index) => (
            <article key={item.title} className="card">
              <span className="index-num">Conviction 0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Institutional operating principles" title="Eight commitments" lede={about.principlesIntro} tone="band-alt">
        <div className="grid-2">
          {about.principles.map((item, index) => (
            <article key={item.title} className="card">
              <span className="index-num">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="2018–2035" title="Our journey">
        <ol className="timeline">
          {about.journey.map((item) => (
            <li key={item.year}>
              <span className="timeline-year">{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="architecture" eyebrow="Institutional ecosystem" title="Two arms, one infrastructure" lede={about.armsIntro} tone="band-wash">
        <div className="grid-2">
          {about.arms.map((arm) => (
            <article key={arm.id} id={arm.id} className="card">
              <span className="index-num">{arm.badge}</span>
              <h3>{arm.title}</h3>
              <p>{arm.body}</p>
              {arm.meta.map(([label, value]) => (
                <p key={label}><strong>{label}. </strong>{value}</p>
              ))}
            </article>
          ))}
        </div>
        <PartnerLogos brands={partnerBrands} />
      </Section>

      <Section id="platforms" eyebrow="Delivery and convening platforms" title="Where the work meets people">
        <div style={{ display: "grid", gap: "1rem" }}>
          {about.platforms.map((platform) => (
            <article key={platform.id} id={platform.id} className="card">
              {platform.logo ? (
                <a href={platform.site} target="_blank" rel="noopener noreferrer">
                  <img className="platform-mark" src={platform.logo} alt={platform.title} />
                </a>
              ) : null}
              <span className="index-num">{platform.badge}</span>
              <h3>{platform.title}</h3>
              <p>{platform.overview}</p>
              <h4 className="h-serif" style={{ margin: "1rem 0 0.2rem", fontSize: "1.05rem" }}>What it offers</h4>
              <ul className="plain-list">
                {platform.offerings.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <h4 className="h-serif" style={{ margin: "1rem 0 0.2rem", fontSize: "1.05rem" }}>Who it serves</h4>
              <ul className="plain-list">
                {platform.serves.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="btn-row">
                {platform.ctas.map((cta, index) => (
                  <Button key={cta.label} href={cta.href} external={cta.external} variant={index === 0 ? "primary" : "secondary"}>
                    {cta.label}
                  </Button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="footprint" eyebrow="Where we work" title={about.footprint.title} lede={about.footprint.lede} tone="band-alt">
        <ul className="plain-list">
          {about.footprint.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <p className="lede">{about.footprint.close}</p>
        <p>
          Uganda desk: <a href={`mailto:${about.footprint.ugandaEmail}`}>{about.footprint.ugandaEmail}</a>
        </p>
      </Section>

      <Section id="leadership" eyebrow="Founder" title={about.leadership.title}>
        <p className="lede" style={{ marginTop: 0 }}>{about.leadership.body}</p>
      </Section>

      <CtaBand
        title={about.close.title}
        actions={[about.close.primary, about.close.secondary, about.close.tertiary]}
      />
    </>
  );
}
