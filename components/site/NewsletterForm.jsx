"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/ToastContext";

export default function NewsletterForm({ dark = false }) {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact/sendContact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Digest subscriber",
          email: email.trim(),
          subject: "Care Infrastructure Digest",
          message: `Please add ${email.trim()} to the Care Infrastructure Digest.`,
          organization: "Newsletter",
          category: "Newsletter",
          interests: ["Care Infrastructure Digest"],
          location: "",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Subscription could not be sent.", "error");
        return;
      }
      setSent(true);
      setEmail("");
      showToast("You are signed up for the digest.", "success");
    } catch {
      showToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return <p role="status">You are on the list. Watch {email || "your inbox"} for the next digest.</p>;
  }

  return (
    <form className="inline-form" onSubmit={onSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your business email"
        aria-label="Business email"
        style={dark ? { background: "#faf9f5" } : undefined}
      />
      <button className={dark ? "btn btn-on-dark" : "btn btn-primary"} type="submit" disabled={loading}>
        {loading ? "Sending…" : "Subscribe"}
      </button>
      {error ? <span className="field-error" style={{ flexBasis: "100%" }}>{error}</span> : null}
    </form>
  );
}
