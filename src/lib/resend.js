
import { Resend } from "resend";

export async function POST(request) {
  try {
    const { name, email, message } = await request.json();

    // Validate form fields
    if (!name || !email || !message) {
      return Response.json(
        { error: "Please fill in all fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.CONTACT_FROM_EMAIL;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    // Check environment variables
    if (!apiKey || !fromEmail || !toEmail) {
      return Response.json(
        { error: "Email enquiry not configured." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Portfolio enquiry from ${name}`,
      text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `,
    });

    if (error) {
      console.error("Resend Error:", error);

      return Response.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return Response.json({
      success: true,
      message: "Email sent successfully!",
      id: data.id,
    });

  } catch (error) {
    console.error("Email Error:", error);

    return Response.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}
