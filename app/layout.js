import "./globals.css";
import Script from "next/script";
import ClientRootLayout from "./ClientRootLayout";
import DynamicSEO from "@/components/layouts/SEO";

export const metadata = {
  title: {
    default: "Uthabiti Africa — Building Africa’s Care Economy Infrastructure",
    template: "%s | Uthabiti Africa",
  },
  description:
    "Uthabiti Africa connects caregivers, policymakers, employers, and investors to build early childhood care as economic infrastructure across Africa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script src="https://js.paystack.co/v1/inline.js" strategy="afterInteractive" />
      </head>
      <body className="site-body">
        <DynamicSEO />
        <ClientRootLayout>{children}</ClientRootLayout>
      </body>
    </html>
  );
}
