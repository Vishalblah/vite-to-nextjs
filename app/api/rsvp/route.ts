import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, email, guests, dietary, message, attending } = await req.json();

  try {
    // 1. Confirmation email to guest
    await resend.emails.send({
      from: "Wedding <onboarding@resend.dev>", // use this until you have a domain
      to: email,
      subject: "We received your RSVP! 💍",
      html: `
        <h2>Thank you, ${name}!</h2>
        <p>Your RSVP has been received. We're so excited to celebrate with you!</p>
        <p><strong>Attending:</strong> ${attending === "yes" ? "Yes 🎉" : "No"}</p>
        ${attending === "yes" ? `<p><strong>Guests:</strong> ${guests}</p>` : ""}
        ${dietary ? `<p><strong>Dietary:</strong> ${dietary}</p>` : ""}
        ${message ? `<p><strong>Your message:</strong> ${message}</p>` : ""}
      `,
    });

    // 2. Notification email to yourself
    await resend.emails.send({
      from: "Wedding RSVP <onboarding@resend.dev>",
      to: "your@email.com", // ← your personal email
      subject: `New RSVP from ${name}`,
      html: `
        <h2>New RSVP Received!</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Attending:</strong> ${attending === "yes" ? "Yes 🎉" : "No"}</p>
        ${attending === "yes" ? `<p><strong>Guests:</strong> ${guests}</p>` : ""}
        ${dietary ? `<p><strong>Dietary:</strong> ${dietary}</p>` : ""}
        ${message ? `<p><strong>Message:</strong> ${message}</p>` : ""}
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }
}
