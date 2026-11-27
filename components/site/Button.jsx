import Link from "next/link";

export default function Button({ href, variant = "primary", children, external = false }) {
  const className = `btn btn-${variant}`;
  if (!href) {
    return <span className={className}>{children}</span>;
  }
  const leavesSite = href.startsWith("http");
  if (external || leavesSite || href.startsWith("mailto:") || href.startsWith("#")) {
    return (
      <a className={className} href={href} target={leavesSite ? "_blank" : undefined} rel={leavesSite ? "noreferrer" : undefined}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}
