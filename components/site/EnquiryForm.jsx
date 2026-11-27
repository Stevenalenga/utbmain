"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { interestOptions, stakeholderOptions } from "@/lib/siteContent";
import { useToast } from "@/components/ui/ToastContext";

const empty = {
  name: "",
  email: "",
  organization: "",
  category: "",
  interests: [],
  location: "",
  message: "",
  consent: false,
};

function FormInner() {
  const params = useSearchParams();
  const { showToast } = useToast();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const query = params.toString();

  useEffect(() => {
    const search = new URLSearchParams(query);
    const interest = search.get("interest");
    const topic = search.get("topic") || "";
    const category = search.get("category") || "";
    setForm((current) => ({
      ...current,
      category: category || current.category,
      interests: interest
        ? Array.from(new Set([...current.interests, interest]))
        : current.interests,
      message: current.message || topic,
    }));
  }, [query]);

  const setField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const toggleInterest = (value) => {
    setForm((current) => {
      const has = current.interests.includes(value);
      return {
        ...current,
        interests: has
          ? current.interests.filter((item) => item !== value)
          : [...current.interests, value],
      };
    });
    setErrors((current) => ({ ...current, interests: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!/^[a-zA-Z\s'.-]{2,}$/.test(form.name.trim())) next.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid work email.";
    if (!form.organization.trim()) next.organization = "Enter your organization.";
    if (!form.category) next.category = "Select a stakeholder category.";
    if (form.interests.length === 0) next.interests = "Select at least one area of interest.";
    if (form.message.trim().length < 12) next.message = "Outline your goals in a short paragraph.";
    if (!form.consent) next.consent = "Consent is required so we can reply.";
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    const categoryLabel = stakeholderOptions.find((item) => item.value === form.category)?.label || form.category;
    const interestLabels = interestOptions
      .filter((item) => form.interests.includes(item.value))
      .map((item) => item.label);

    setLoading(true);
    try {
      const res = await fetch("/api/contact/sendContact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          organization: form.organization.trim(),
          category: categoryLabel,
          interests: interestLabels,
          location: form.location.trim(),
          subject: `Partnership inquiry: ${categoryLabel}`,
          message: form.message.trim(),
          consent: true,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "We could not send your inquiry. Try again.", "error");
        return;
      }
      setSent(true);
      showToast("Inquiry sent. We will reply to your work email.", "success");
      setForm(empty);
    } catch {
      showToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="form-success" role="status">
        <strong>Your inquiry is with the right team.</strong>
        <p>We received your message and will reply to the work email you provided.</p>
        <button className="btn btn-secondary" type="button" onClick={() => setSent(false)} style={{ marginTop: "0.8rem" }}>
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={onSubmit} noValidate>
      <label>
        Full name
        <input name="name" value={form.name} placeholder="e.g., Dr. Jane Doe" onChange={(e) => setField("name", e.target.value)} autoComplete="name" />
        {errors.name ? <span className="field-error">{errors.name}</span> : null}
      </label>
      <label>
        Work email
        <input name="email" type="email" value={form.email} placeholder="e.g., j.doe@organization.org" onChange={(e) => setField("email", e.target.value)} autoComplete="email" />
        {errors.email ? <span className="field-error">{errors.email}</span> : null}
      </label>
      <label>
        Organization / institution
        <input name="organization" value={form.organization} placeholder="e.g., County Government of Kisumu" onChange={(e) => setField("organization", e.target.value)} />
        {errors.organization ? <span className="field-error">{errors.organization}</span> : null}
      </label>
      <label>
        Stakeholder category
        <select name="category" value={form.category} onChange={(e) => setField("category", e.target.value)}>
          <option value="">Select a category</option>
          {stakeholderOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        {errors.category ? <span className="field-error">{errors.category}</span> : null}
      </label>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: "0.45rem" }}>Area of interest</legend>
        <div className="checks">
          {interestOptions.map((option) => (
            <label key={option.value}>
              <input
                type="checkbox"
                checked={form.interests.includes(option.value)}
                onChange={() => toggleInterest(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        {errors.interests ? <span className="field-error">{errors.interests}</span> : null}
      </fieldset>
      <label>
        Project location / region
        <input name="location" value={form.location} placeholder="e.g., Nairobi, Kenya / Regional Sub-Saharan Africa" onChange={(e) => setField("location", e.target.value)} />
      </label>
      <label>
        Message / project overview
        <textarea name="message" value={form.message} placeholder="Please outline your partnership goals, timeline, and key questions." onChange={(e) => setField("message", e.target.value)} />
        {errors.message ? <span className="field-error">{errors.message}</span> : null}
      </label>
      <label className="checks">
        <span style={{ display: "flex", gap: "0.55rem", alignItems: "flex-start" }}>
          <input type="checkbox" checked={form.consent} onChange={(e) => setField("consent", e.target.checked)} />
          <span>I agree that Uthabiti Africa may use these details to reply to this enquiry.</span>
        </span>
        {errors.consent ? <span className="field-error">{errors.consent}</span> : null}
      </label>
      <div>
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Sending…" : "Send Inquiry"}
        </button>
      </div>
    </form>
  );
}

export default function EnquiryForm() {
  return (
    <Suspense fallback={<p>Loading the enquiry form…</p>}>
      <FormInner />
    </Suspense>
  );
}
