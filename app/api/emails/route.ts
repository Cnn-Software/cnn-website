

import ContactEmail from "@/app/emails/ContactEmail";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { firstName, lastName, email, phone, message } = body;

    const { data, error } = await resend.emails.send({
      from: "Urban Villa <onboarding@resend.dev>",
      to: "cnnurbanvilla@gmail.com",
      subject: "New Inquiry Received",
      react: ContactEmail({
        firstName,
        lastName,
        email,
        phone,
        message,
      }),
    });

    if (error) {
      console.error(error);
      return Response.json({ error }, { status: 500 });
    }

    return Response.json({ data });
  } catch (err) {
    console.error("Server error:", err);
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}

