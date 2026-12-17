import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Resend reports a rejected email in `error` instead of throwing
    const { data, error } = await resend.emails.send({
      from: 'Chef Irina <onboarding@resend.dev>',
      to: ['info@chefirinauae.com'], // Replace with your email
      subject: `New Contact: ${subject}`,
      html: `
        <h2>New Contact</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    if (error) {
      console.error('Resend rejected the email:', error);
      return NextResponse.json({ success: false, error: error.message }, { status: 502 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
} 