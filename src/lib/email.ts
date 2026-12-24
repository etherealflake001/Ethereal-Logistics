
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = "Ethereal Logistics <onboarding@resend.dev>";

type EmailParams = {
  to: string;
  subject: string;
  html: string;
};

export async function sendEmail({
  to,
  subject,
  html,
}: EmailParams) {
  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is missing.");
    return { success: false };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html,
    });

    if (error) {
      console.error("Email sending failed:", error);
      return { success: false };
    }

    return {
      success: true,
      id: data?.id,
    };
  } catch (error) {
    console.error("Email error:", error);
    return { success: false };
  }
}

export function welcomeEmail(name: string) {
  return `
    <div style="font-family: Arial, sans-serif; color: #0E0F11; padding: 24px;">
      <h1>Welcome to Ethereal Logistics, ${name.replace(/[<>&]/g, "")}!</h1>
      <p>Thank you for creating an account with us.</p>
      <p>We're delighted to have you on board.</p>
      <p>You can now book shipments and track your deliveries.</p>
      <p style="color: #C8102E; font-weight: bold;">
        Moving your world, one delivery at a time.
      </p>
      <p>Ethereal Logistics Team</p>
    </div>
  `;
}

export function shipmentStatusEmail(
  name: string,
  trackingId: string,
  status: string
) {
  return `
    <div style="font-family: Arial, sans-serif; color: #0E0F11; padding: 24px;">
      <h1>Shipment Update</h1>
      <p>Hello ${name},</p>
      <p>Your shipment status has been updated.</p>
      <p><strong>Tracking ID:</strong> ${trackingId}</p>
      <p><strong>New status:</strong> ${status.replaceAll("_", " ")}</p>
      <p>Thank you for choosing Ethereal Logistics.</p>
    </div>
  `;
}
