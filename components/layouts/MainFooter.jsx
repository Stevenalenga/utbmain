import Link from "next/link";
import NewsletterForm from "@/components/site/NewsletterForm";
import { footerColumns, org } from "@/lib/siteContent";

export default function MainFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>Stay Informed on Africa&apos;s Care Economy</h2>
            <p style={{ margin: "0 0 0.4rem", maxWidth: "36ch" }}>
              Get quarterly insights, policy briefs, and event updates delivered to your inbox.
            </p>
            <NewsletterForm dark />
            <p style={{ marginTop: "1.1rem" }}>
              <strong style={{ color: "#fff" }}>{org.hq.street}</strong>
              <br />
              {org.hq.postal}
              <br />
              <a href={`mailto:${org.email}`}>{org.email}</a>
              <br />
              Phone: {org.phone}
              <br />
              Tel: {org.tel}
            </p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.label}>
              <div className="footer-label">{column.label}</div>
              <ul className="footer-links">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-base">
          <span>We Collaborate. We Don&apos;t Compete.</span>
          <span>Nairobi · Uganda · Malawi</span>
        </div>
      </div>
    </footer>
  );
}
