import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, phone, position, coverLetter, cv, cvFileName } = await request.json();

    // Log the incoming data for debugging
    console.log('Received application data:', {
      name,
      email,
      phone,
      position,
      hasCv: !!cv,
      cvFileName
    });

    // Create HTML content
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Job Application</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <!-- Header with Logo and Brand Color -->
          <div style="background-color: #1E1E4B; padding: 30px 20px; text-align: center;">
            <img src="https://www.chefirinauae.com/images/logo-ci.png" alt="Chef Irina" style="height: 60px; margin-bottom: 10px;">
            <h1 style="color: white; margin: 0; font-size: 24px;">New Job Application</h1>
          </div>

          <!-- Main Content -->
          <div style="max-width: 600px; margin: 0 auto; padding: 30px 20px;">
            <!-- Position Badge -->
            <div style="background-color: #F3F4F6; border-radius: 8px; padding: 15px; margin-bottom: 25px; text-align: center;">
              <h2 style="margin: 0; color: #1E1E4B; font-size: 20px;">Position: ${position}</h2>
            </div>

            <!-- Applicant Information -->
            <div style="background-color: white; border-radius: 8px; border: 1px solid #E5E7EB; padding: 20px; margin-bottom: 25px;">
              <h3 style="color: #1E1E4B; margin-top: 0; margin-bottom: 15px; font-size: 18px;">Applicant Details</h3>
              
              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6B7280; font-size: 14px;">Full Name</p>
                <p style="margin: 5px 0 0 0; font-size: 16px;">${name}</p>
              </div>

              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6B7280; font-size: 14px;">Email Address</p>
                <p style="margin: 5px 0 0 0; font-size: 16px;">
                  <a href="mailto:${email}" style="color: #1E1E4B; text-decoration: none;">${email}</a>
                </p>
              </div>

              <div style="margin-bottom: 15px;">
                <p style="margin: 0; color: #6B7280; font-size: 14px;">Phone Number</p>
                <p style="margin: 5px 0 0 0; font-size: 16px;">
                  <a href="tel:${phone}" style="color: #1E1E4B; text-decoration: none;">${phone}</a>
                </p>
              </div>
            </div>

            <!-- Cover Letter -->
            <div style="background-color: white; border-radius: 8px; border: 1px solid #E5E7EB; padding: 20px;">
              <h3 style="color: #1E1E4B; margin-top: 0; margin-bottom: 15px; font-size: 18px;">Cover Letter</h3>
              <div style="background-color: #F9FAFB; padding: 15px; border-radius: 6px; font-size: 16px; line-height: 1.6;">
                ${coverLetter.replace(/\n/g, '<br>')}
              </div>
            </div>

            <!-- CV Attachment Note -->
            ${cv ? `
              <div style="margin-top: 25px; padding: 15px; background-color: #F3F4F6; border-radius: 8px; text-align: center;">
                <p style="margin: 0; color: #1E1E4B;">
                  📎 CV is attached to this email: ${cvFileName || 'cv.pdf'}
                </p>
              </div>
            ` : ''}

            <!-- Footer -->
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #E5E7EB; text-align: center; color: #6B7280; font-size: 14px;">
              <p style="margin: 0;">This is an automated email from Chef Irina's recruitment system.</p>
              <p style="margin: 5px 0 0 0;">© ${new Date().getFullYear()} Chef Irina Restaurant LLC. All rights reserved.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    // Prepare email data exactly like your Postman format
    const { data, error } = await resend.emails.send({
      from: 'Chef Irina <onboarding@resend.dev>',
      to: ['info@chefirinauae.com', 'y.briand@chefirinadm.com'],
      subject: `Job Application: ${position}`,
      html: htmlContent,
      attachments: cv ? [
        {
          filename: cvFileName || 'cv.pdf',
          content: cv.split('base64,')[1],
        },
      ] : undefined
    });

    // Resend reports a rejected email in `error` instead of throwing
    if (error) {
      console.error('Resend rejected the application:', error);
      return NextResponse.json({
        success: false,
        error: error.message,
        details: 'Failed to send application. Please try again or contact support.'
      }, { status: 502 });
    }

    // Log the response from Resend
    console.log('Resend API response:', data);

    return NextResponse.json({ success: true, data });
  } catch (error) {
    // Enhanced error logging
    console.error('Error sending application:', {
      message: (error as Error).message,
      name: (error as Error).name,
      stack: (error as Error).stack,
    });

    return NextResponse.json({ 
      success: false, 
      error: (error as Error).message,
      details: 'Failed to send application. Please try again or contact support.'
    }, { status: 500 });
  }
} 