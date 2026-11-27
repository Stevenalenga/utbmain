export default function Section({ id, eyebrow, title, lede, children, tone = "", tight = false }) {
  const className = ["band", tight ? "band-tight" : "", tone].filter(Boolean).join(" ");
  return (
    <section id={id} className={className}>
      <div className="wrap">
        {eyebrow || title || lede ? (
          <header className="band-head">
            {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
            {title ? <h2>{title}</h2> : null}
            {lede ? <p className="lede">{lede}</p> : null}
          </header>
        ) : null}
        {children}
      </div>
    </section>
  );
}
