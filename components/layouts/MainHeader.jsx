"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { navLinks, utilityAudiences } from "@/lib/siteContent";

export default function MainHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="utility-bar">
        {utilityAudiences.map((item) => (
          <Link key={item.id} href={item.href}>
            For {item.name}
          </Link>
        ))}
      </div>
      <div className="nav-bar">
        <Link href="/" className="brand-logo" aria-label="Uthabiti Africa">
          <img src="/logos/logo.png" alt="Uthabiti Africa" width={160} height={58} />
        </Link>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={`nav-links${open ? " is-open" : ""}`} aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.name}
            </Link>
          ))}
          <Link className="btn btn-primary" href="/partner-connect">
            Partner With Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
