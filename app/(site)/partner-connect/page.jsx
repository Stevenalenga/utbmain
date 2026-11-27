import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import Button from "@/components/site/Button";
import EnquiryForm from "@/components/site/EnquiryForm";
import CtaBand from "@/components/site/CtaBand";
import { org, partner } from "@/lib/siteContent";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "Partner & Connect",
  description: partner.lede,
};

export default function PartnerPage() {
  return (
    <>
      <PageHero
        kicker={partner.kicker}
        title={partner.title}
        lede={partner.lede}
        image={photos.contactHero}
        actions={[
          { ...partner.primary, variant: "primary" },
          { ...partner.secondary, variant: "secondary" },
        ]}
      />

      <Section eyebrow="Engagement pathways" title={partner.pathwaysTitle} lede={partner.pathwaysLede}>
        <div className="grid-3">
          {partner.pathways.map((path) => (
            <article key={path.title} className="card">
              <h3>{path.title}</h3>
              <p><strong>{path.focus}</strong></p>
              <p>{path.body}</p>
              <div className="btn-row">
                <Button href={path.href} external={path.external}>{path.cta}</Button>
                {path.extra ? <Button href={path.extra.href} variant="secondary">{path.extra.label}</Button> : null}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="How we partner" title="Partnership principles" tone="band-alt">
        <ul className="plain-list">
          {partner.principles.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </Section>

      <Section id="form" eyebrow="Intake" title={partner.form.title} lede={partner.form.note}>
        <div className="grid-2">
          <EnquiryForm />
          <aside className="card card-petrol">
            <h3>Which team receives this?</h3>
            <p>Public-benefit grants, community programmes, and network support go to the Foundation. Policy, workplace care, and market advisory go to UAAS. UCEI investment conversations are routed across both.</p>
            <p>Email: <a href={`mailto:${org.email}`}>{org.email}</a></p>
          </aside>
        </div>
      </Section>

      <Section id="offices" eyebrow="Regional presence" title="Our offices" tone="band-wash">
        <div className="grid-2">
          <article className="card">
            <h3>{org.hq.title}</h3>
            <p>{org.hq.street}</p>
            <p>{org.hq.postal}</p>
            <p>Email: <a href={`mailto:${org.email}`}>{org.email}</a></p>
            <p>Phone: {org.phone}</p>
            <p>Tel: {org.tel}</p>
          </article>
          <article className="card">
            <h3>{org.bungoma.title}</h3>
            <p>{org.bungoma.address}</p>
            <p>Email: <a href={`mailto:${org.email}`}>{org.email}</a></p>
          </article>
        </div>
        <div className="grid-3" style={{ marginTop: "1rem" }}>
          <article className="card">
            <h3>Advisory</h3>
            <p><a href={`mailto:${org.advisory}`}>{org.advisory}</a></p>
          </article>
          <article className="card">
            <h3>Foundation & grants</h3>
            <p><a href={`mailto:${org.grants}`}>{org.grants}</a></p>
            <p><a href={`mailto:${org.foundationEmail}`}>{org.foundationEmail}</a></p>
          </article>
          <article className="card">
            <h3>Press</h3>
            <p><a href={`mailto:${org.press}`}>{org.press}</a></p>
          </article>
        </div>
      </Section>

      <Section id="faq" eyebrow="Partnership FAQ" title="Before you write">
        <div className="faq-list">
          {partner.faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand title={partner.close.title} body={partner.close.body} actions={[partner.close.primary]} />
    </>
  );
}
