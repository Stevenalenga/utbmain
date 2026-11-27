import Button from "./Button";

export default function CtaBand({ title, body, actions = [] }) {
  return (
    <div className="wrap" style={{ paddingBottom: "4rem" }}>
      <div className="cta-band">
        <div>
          <h2>{title}</h2>
          {body ? <p>{body}</p> : null}
        </div>
        <div className="btn-row" style={{ marginTop: 0 }}>
          {actions.map((action, index) => (
            <Button
              key={action.label}
              href={action.href}
              external={action.external}
              variant={index === 0 ? "on-dark" : "on-dark-ghost"}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
