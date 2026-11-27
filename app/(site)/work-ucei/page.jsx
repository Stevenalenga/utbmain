import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import Button from "@/components/site/Button";
import CtaBand from "@/components/site/CtaBand";
import { work } from "@/lib/siteContent";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "Our Work & UCEI",
  description: work.lede,
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        kicker={work.kicker}
        title={work.title}
        lede={work.lede}
        image={photos.consultancyHero}
        actions={[
          { label: "See the partnership pillars", href: "#pillars", variant: "primary" },
          { label: "Talk to UAAS", href: "#uaas", variant: "secondary" },
        ]}
      />

      <Section eyebrow={work.pillarsIntro.eyebrow} title={work.pillarsIntro.title} lede={work.pillarsIntro.lede}>
        <div className="grid-2">
          {work.pillars.map((pillar, index) => (
            <article key={pillar.title} className="card">
              <span className="index-num">0{index + 1}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="ucei" tone="band-ink">
        <p className="kicker">{work.ucei.eyebrow}</p>
        <h2>{work.ucei.title}</h2>
        <p className="lede" style={{ color: "#e6e2d6" }}>{work.ucei.lede}</p>
        <div className="btn-row">
          <Button href={work.ucei.primary.href} variant="on-dark">{work.ucei.primary.label}</Button>
          <Button href={work.ucei.secondary.href} variant="on-dark-ghost">{work.ucei.secondary.label}</Button>
        </div>
      </Section>

      <Section title={work.why.title}>
        {work.why.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="lede">{paragraph}</p>
        ))}
        <aside className="conviction">
          <p className="kicker">Our core thesis</p>
          <p><strong>{work.why.thesis}</strong></p>
        </aside>
      </Section>

      <Section eyebrow="Building blocks" title={work.systemsTitle} lede={work.systemsLede} tone="band-alt">
        <div className="grid-3">
          {work.systems.map((system, index) => (
            <article key={system.title} className="card">
              <span className="index-num">0{index + 1}</span>
              <h3>{system.title}</h3>
              <p>{system.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="pillars" eyebrow="Co-investment" title={work.pillarsTable.title} lede={work.pillarsTable.lede}>
        <div className="table-wrap">
          <table className="briefing-table">
            <thead>
              <tr>
                <th>Pillar</th>
                <th>Focus area</th>
                <th>Impact objective</th>
              </tr>
            </thead>
            <tbody>
              {work.pillarsTable.rows.map((row) => (
                <tr key={row[0]}>
                  <td className="dim">{row[0]}</td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title={work.actors.title} lede={work.actors.lede} tone="band-wash">
        <div className="table-wrap">
          <table className="briefing-table">
            <thead>
              <tr>
                <th>Actor</th>
                <th>Contribution</th>
              </tr>
            </thead>
            <tbody>
              {work.actors.rows.map((row) => (
                <tr key={row[0]}>
                  <td className="dim">{row[0]}</td>
                  <td>{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id={work.uaas.id} eyebrow="Technical assistance" title={work.uaas.title}>
        <p className="lede" style={{ marginTop: 0 }}>{work.uaas.overview}</p>
        <ul className="plain-list">
          {work.uaas.services.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <h3 style={{ marginTop: "1.25rem", fontSize: "1.25rem" }}>Who it serves</h3>
        <ul className="plain-list">
          {work.uaas.serves.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="btn-row">
          {work.uaas.ctas.map((cta, index) => (
            <Button key={cta.label} href={cta.href} variant={index === 0 ? "primary" : "secondary"}>{cta.label}</Button>
          ))}
        </div>
      </Section>

      <Section title={work.matrix.title} lede={work.matrix.lede} tone="band-alt">
        <div className="table-wrap">
          <table className="briefing-table">
            <thead>
              <tr>
                <th>Stakeholder</th>
                <th>Primary needs</th>
                <th>Platform</th>
                <th>Key action</th>
              </tr>
            </thead>
            <tbody>
              {work.matrix.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => <td key={cell}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CtaBand title={work.close.title} body={work.close.body} actions={[work.close.primary, work.close.secondary]} />
    </>
  );
}
