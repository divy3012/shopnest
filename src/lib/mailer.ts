import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

export async function sendDeliveryOtpMail(
  email: string,
  otp: string,
): Promise<void> {
  await transporter.sendMail({
    from: `"ShopNest Delivery" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: "Your Delivery OTP",
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:20px;border:1px solid #e5e7eb;border-radius:10px;">
        <h2 style="color:#2563eb;">ShopNest Delivery Verification</h2>

        <p>Your delivery verification OTP is:</p>

        <div style="margin:20px 0;padding:15px;background:#eff6ff;border-radius:8px;text-align:center;">
          <h1 style="margin:0;letter-spacing:6px;color:#1d4ed8;">
            ${otp}
          </h1>
        </div>

        <p>
          This OTP is valid for <b>10 minutes</b>.
        </p>

        <p>
          Please do not share this OTP with anyone.
        </p>

        <hr>

        <p style="font-size:12px;color:#6b7280;">
          © ${new Date().getFullYear()} ShopNest. All rights reserved.
        </p>
      </div>
    `,
  });
}
