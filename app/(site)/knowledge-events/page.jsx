import PageHero from "@/components/site/PageHero";
import Section from "@/components/site/Section";
import Button from "@/components/site/Button";
import CtaBand from "@/components/site/CtaBand";
import NewsletterForm from "@/components/site/NewsletterForm";
import { knowledge, org } from "@/lib/siteContent";
import { photos } from "@/lib/photos";

export const metadata = {
  title: "Knowledge Hub & Events",
  description: knowledge.lede,
};

export default function KnowledgePage() {
  return (
    <>
      <PageHero
        kicker={knowledge.kicker}
        title={knowledge.title}
        lede={knowledge.lede}
        image={photos.eventsHero}
        actions={[
          { ...knowledge.primary, variant: "primary" },
          { ...knowledge.secondary, variant: "secondary" },
        ]}
      />

      <Section id="library" eyebrow="Research library" title={knowledge.libraryIntro.title} lede={knowledge.libraryIntro.body}>
        <article className="card card-gold">
          <span className="index-num">Featured publication</span>
          <h3>{knowledge.featured.title}</h3>
          <p>{knowledge.featured.overview}</p>
          <p><strong>Key finding. </strong>{knowledge.featured.finding}</p>
          <p><strong>For. </strong>{knowledge.featured.audience}</p>
          <div className="btn-row">
            <Button href={knowledge.featured.cta.href}>{knowledge.featured.cta.label}</Button>
          </div>
        </article>
        <div className="grid-2" style={{ marginTop: "1rem" }}>
          {knowledge.categories.map((category) => (
            <article key={category.title} className="card">
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <ul className="plain-list">
                {category.titles.map((title) => <li key={title}>{title}</li>)}
              </ul>
              <div className="btn-row">
                <Button href={category.action.href} variant="secondary">{category.action.label}</Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="events" eyebrow="Convenings" title={knowledge.convenings.title} lede={knowledge.convenings.body} tone="band-alt">
        <div style={{ display: "grid", gap: "1rem" }}>
          {knowledge.convenings.items.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <ul className="plain-list">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <div className="btn-row">
                {item.ctas.map((cta, index) => (
                  <Button key={cta.label} href={cta.href} variant={index === 0 ? "primary" : "secondary"}>{cta.label}</Button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="news" eyebrow="News" title="From the movement">
        <div className="grid-2">
          {knowledge.news.map((story) => (
            <article key={story.title} className="card news-card">
              <p className="meta">{story.category} · {story.date} · {story.author}</p>
              <h3>{story.title}</h3>
              <p>{story.excerpt}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="media" eyebrow="Media room" title={knowledge.media.title} tone="band-wash">
        <div className="grid-2">
          <article className="card">
            <h3>Press</h3>
            <p>{knowledge.media.press}</p>
            <p><a href={`mailto:${org.press}`}>{org.press}</a></p>
            <div className="btn-row">
              <Button href={knowledge.media.kit.href} variant="secondary">{knowledge.media.kit.label}</Button>
            </div>
          </article>
          <article className="card">
            <h3>{knowledge.media.newsletter.title}</h3>
            <p>{knowledge.media.newsletter.body}</p>
            <NewsletterForm />
          </article>
        </div>
      </Section>

      <CtaBand title={knowledge.close.title} body={knowledge.close.body} actions={[knowledge.close.primary, knowledge.close.secondary]} />
    </>
  );
}
