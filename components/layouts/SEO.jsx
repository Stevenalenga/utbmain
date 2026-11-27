"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/siteContent";

const extras = {
  "/donate": {
    title: "Donate | Uthabiti Africa",
    description: "Support Uthabiti Africa Foundation programmes that strengthen childcare for families and care workers.",
  },
  "/careers": {
    title: "Careers | Uthabiti Africa",
    description: "Open roles at Uthabiti Africa. Join the work of building Africa’s care economy infrastructure.",
  },
  "/insights": {
    title: "Insights | Uthabiti Africa",
    description: "County-level figures on childcare facilities, children in care, caregivers, and network members.",
  },
};

export default function DynamicSEO() {
  const pathname = usePathname();
  const match = navLinks.find((link) => link.href === pathname);
  const seo = match
    ? { title: match.title, description: match.description }
    : extras[pathname] || {
        title: "Uthabiti Africa",
        description: "Building Africa’s care economy infrastructure.",
      };

  useEffect(() => {
    document.title = seo.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", seo.description);
  }, [seo.title, seo.description]);

  return null;
}
