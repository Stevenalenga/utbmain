import { transporter } from "@/lib/mailer";
import { contactAutoReplyTemplate } from "@/lib/emailTemplates";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req) {
  try {
    const body = await req.json();

    const {
      firstName,
      lastName,
      name,
      email,
      phone,
      subject,
      message,
      organization,
      category,
      interests,
      location,
    } = body;

    const fullName =
      name ||
      `${firstName || ""} ${lastName || ""}`.trim();

    const clean = (value) => String(value ?? "").replace(/[\r\n]/g, " ").trim();
    const safeEmailAddress = clean(email);

    if (!fullName || !safeEmailAddress || !subject || !message) {
      return Response.json(
        { error: "All required fields must be provided" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmailAddress)) {
      return Response.json(
        { error: "A valid email is required" },
        { status: 400 }
      );
    }

    const interestText = Array.isArray(interests)
      ? interests.join(", ")
      : interests || "";

    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(safeEmailAddress);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");
    const safePhone = escapeHtml(phone);
    const safeOrganization = escapeHtml(organization);
    const safeCategory = escapeHtml(category);
    const safeInterests = escapeHtml(interestText);
    const safeLocation = escapeHtml(location);

    await transporter.sendMail({
      from: `"Uthabiti Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo: safeEmailAddress,
      subject: `New Contact Message: ${clean(subject)}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New Contact Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          ${safePhone ? `<p><strong>Phone:</strong> ${safePhone}</p>` : ""}
          ${safeOrganization ? `<p><strong>Organization:</strong> ${safeOrganization}</p>` : ""}
          ${safeCategory ? `<p><strong>Stakeholder category:</strong> ${safeCategory}</p>` : ""}
          ${safeInterests ? `<p><strong>Areas of interest:</strong> ${safeInterests}</p>` : ""}
          ${safeLocation ? `<p><strong>Location:</strong> ${safeLocation}</p>` : ""}
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <p><strong>Message:</strong></p>
          <p>${safeMessage}</p>
        </div>
      `,
    });

    await transporter.sendMail({
      from: `"Uthabiti Africa" <${process.env.EMAIL_USER}>`,
      to: safeEmailAddress,
      subject: "Thank you for contacting Uthabiti Africa",
      html: contactAutoReplyTemplate({
        name: safeName,
      }),
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
