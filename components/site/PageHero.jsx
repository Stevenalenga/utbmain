import Image from "next/image";
import Button from "./Button";

export default function PageHero({ kicker, title, lede, actions = [], image, children }) {
  if (!image) {
    return (
      <header className="wrap page-hero">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
        {actions.length > 0 ? (
          <div className="btn-row">
            {actions.map((action) => (
              <Button key={action.label} href={action.href} variant={action.variant || "primary"} external={action.external}>
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
        {children}
      </header>
    );
  }

  return (
    <header className="hero-banner">
      <Image className="hero-banner-photo" src={image.src} alt={image.alt} fill priority sizes="100vw" />
      <div className="hero-banner-shade" aria-hidden="true" />
      <div className="wrap hero-banner-inner">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
        {actions.length > 0 ? (
          <div className="btn-row">
            {actions.map((action) => (
              <Button key={action.label} href={action.href} variant={action.variant || "primary"} external={action.external}>
                {action.label}
              </Button>
            ))}
          </div>
        ) : null}
        {children}
      </div>
    </header>
  );
}
