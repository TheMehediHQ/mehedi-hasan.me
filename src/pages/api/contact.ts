import type { APIRoute } from "astro";
import { Resend } from "resend";
import { getClientIP, isRateLimited } from "@/lib/rateLimit";

export const prerender = false;

const MAX_NAME_LEN = 120;
const MAX_EMAIL_LEN = 254;
const MAX_MESSAGE_LEN = 4000;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonError(message: string, status: number): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export const POST: APIRoute = async ({ request }) => {
  const ip = getClientIP(request);
  if (await isRateLimited("contact", ip, 5, 600)) {
    return jsonError("Too many messages sent. Please try again later.", 429);
  }

  let body: { name?: string; email?: string; message?: string; honeypot?: string };

  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid JSON", 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const honeypot = typeof body.honeypot === "string" ? body.honeypot.trim() : "";

  if (honeypot) {
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers: { "Content-Type": "application/json" } });
  }

  if (!name || !email || !message) {
    return jsonError("All fields are required", 400);
  }

  if (name.length > MAX_NAME_LEN || email.length > MAX_EMAIL_LEN || message.length > MAX_MESSAGE_LEN) {
    return jsonError("Input exceeds maximum allowed length", 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return jsonError("Invalid email address", 400);
  }

  const apiKey = import.meta.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return jsonError("Contact service is not configured", 500);
  }

  try {
    const resend = new Resend(apiKey);
    const from = import.meta.env.RESEND_FROM_EMAIL || "Contact Form <onboarding@resend.dev>";
    const to = import.meta.env.CONTACT_TO_EMAIL || "hello@mehedi-hasan.me";
    const safeSubjectName = name.replace(/[\r\n]+/g, " ");

    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: `New message from ${safeSubjectName}`,
      html: `
        <h2>New Contact Form Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return jsonError("Failed to send message", 500);
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return jsonError("Internal server error", 500);
  }
};
