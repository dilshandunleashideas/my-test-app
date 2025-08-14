import nodemailer from 'nodemailer';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      firstName,
      lastName,
      company,
      email,
      country,
      phone,
      contactReason,
      message,
    } = body;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'dissanayaked54@gmail.com',
        pass: 'qjvn yoev yyjh roxi', // generated from Google App Passwords         // replace with your Google App Password
      },
    });

    await transporter.verify();

    // Email to YOU with full details
    const mailOptionsToYou = {
      from: `"Contact Form" <your-gmail@gmail.com>`,
      to: 'dissanayaked54@gmail.com',
      subject: `New Contact Form Submission - ${contactReason}`,
      replyTo: email,
      html: `
  <div style="background-color:#f2f4f7;padding:40px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <div style="max-width:620px;margin:0 auto;background-color:#fff;border-radius:10px;box-shadow:0 6px 18px rgba(0,0,0,0.06);overflow:hidden;">
      
      <!-- Header -->
      <div style="background-color:#17C3C0;padding:20px 30px;text-align:center;">
        <img src="https://via.placeholder.com/60" alt="Kenobi Logo" style="width:60px;height:60px;border-radius:50%;margin-bottom:10px;" />
        <h2 style="color:#fff;font-size:20px;margin:0;">New Contact Form Submission</h2>
      </div>

      <!-- Body -->
      <div style="padding:30px;">
        <table style="width:100%;border-collapse:collapse;font-size:15px;color:#2d3748;">
          <tr>
            <td style="padding:10px 0;font-weight:600;width:120px;">Name:</td>
            <td>${firstName} ${lastName}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;font-weight:600;">Company:</td>
            <td>${company}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;font-weight:600;">Email:</td>
            <td><a href="mailto:${email}" style="color:#3182ce;text-decoration:none;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding:10px 0;font-weight:600;">Phone:</td>
            <td><strong>${phone}</strong></td>
          </tr>
          <tr>
            <td style="padding:10px 0;font-weight:600;">Country:</td>
            <td>${country}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;font-weight:600;">Reason:</td>
            <td>
              <span style="display:inline-block;background-color:#e2e8f0;color:#1a202c;padding:4px 10px;border-radius:20px;font-size:13px;">
                ${contactReason}
              </span>
            </td>
          </tr>
        </table>

        <!-- Message -->
        <div style="margin-top:30px;">
          <p style="margin:0 0 10px;font-weight:600;">Message:</p>
          <div style="background-color:#f7fafc;padding:15px;border-radius:6px;border:1px solid #e2e8f0;color:#2d3748;white-space:pre-line;">
            ${message}
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div style="background-color:#f9fafb;padding:20px 30px;text-align:center;color:#a0aec0;font-size:13px;">
        Sent on ${new Date().toLocaleString()} • Kenobi Team
      </div>
    </div>
  </div>
`,


    };

    // Confirmation email TO THE SENDER
    const mailOptionsToSender = {
      from: `"Kenobi Contacts" <kenobi@info.com>`, // Update to your email
      to: email,
      subject: 'Thank You for Contacting Kenobi',
      html: `
<div style="margin:0;padding:0;background-color:#f6f9fc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <div style="max-width:600px;margin:30px auto;padding:30px;background-color:#ffffff;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.1);">
      <div style="text-align:center;margin-bottom:30px;">
        <img src="https://via.placeholder.com/80" alt="Kenobi Logo" style="border-radius:50%;margin-bottom:10px;" />
        <h2 style="color:#2d3748;margin:0;">Thank You for Contacting Us</h2>
      </div>

      <div style="color:#4a5568;font-size:16px;line-height:1.6;">
        <p>Hi ${firstName},</p>

        <p>
          Thank you for reaching out to the Kenobi team. We truly appreciate you taking the time to contact us.
          Your message has been received and is very important to us.
        </p>

        <p>
          One of our representatives will review your inquiry and get back to you as soon as possible, usually within 24–48 hours.
        </p>

        <p>
          If you have any urgent questions or need immediate assistance, please feel free to reply to this email or call our support line at 
          <strong style="color:#1a202c;">12345-67890-Udara</strong>.
        </p>

        <div style="text-align:center;margin-top:30px;">
          <a href=""
             style="display:inline-block;padding:14px 28px;background-color:#2b6cb0;color:#ffffff;text-decoration:none;border-radius:6px;font-weight:600;transition:background-color 0.3s ease;">
           Get Started With Kenobi
          </a>
        </div>

        <p style="margin-top:40px;font-size:14px;color:#718096;text-align:center;">
          You are receiving this message because you contacted Kenobi.<br />
          <a href="https://yourdomain.com/unsubscribe" style="color:#718096;text-decoration:underline;">Unsubscribe</a>
        </p>
      </div>
    </div>
  </div>
  `,
    };


    // Send both emails in parallel
    await Promise.all([
      transporter.sendMail(mailOptionsToYou),
      transporter.sendMail(mailOptionsToSender),
    ]);

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Email send error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
