import nodemailer from "nodemailer";

// Create transporter using Gmail SMTP with SSL
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,       // SSL port
    secure: true,    // true for SSL
    auth: {
        user: process.env.EMAIL_USER,  // Your Gmail address
        pass: process.env.EMAIL_PASS,  // Your 16-character App Password
    },
});

// In production, integrate with services like SendGrid, AWS SES, or Resend

export const sendBillReminderEmail = async (bill) => {
    try {
        const emailContent = {
            from: `"Property Management" <${process.env.EMAIL_USER}>`, // sender
            to: bill.userEmail,
            subject: `Bill Reminder: ${bill.utilityType} - $${bill.amount}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Utility Bill Reminder</h2>
          <p>Dear Resident,</p>
          <p>This is a reminder that you have a new utility bill:</p>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Utility Type:</strong> ${bill.utilityType.toUpperCase()}</p>
            <p><strong>Amount:</strong> $${bill.amount.toFixed(2)}</p>
            <p><strong>Due Date:</strong> ${new Date(bill.dueDate).toLocaleDateString()}</p>
            <p><strong>Billing Period:</strong> ${new Date(bill.billingPeriod.start).toLocaleDateString()} - ${new Date(bill.billingPeriod.end).toLocaleDateString()}</p>
            ${bill.usage ? `<p><strong>Usage:</strong> ${bill.usage} ${bill.unit}</p>` : ""}
          </div>
          <p>Please log in to your dashboard to view and pay your bill.</p>
          <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/utilities" 
             style="display: inline-block; background-color: #0070f3; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
            View Bill
          </a>
          <p>Thank you for your prompt attention to this matter.</p>
          <p>Best regards,<br>Property Management</p>
        </div>
      `,
        };

        const info = await transporter.sendMail(emailContent);
        console.log(`[Email Service] Bill reminder sent to ${bill.userEmail}, MessageId: ${info.messageId}`);
    } catch (error) {
        console.error("[Email Service] Error sending bill reminder:", error);
        throw error;
    }
};

export const sendPaymentConfirmationEmail = async (bill) => {
    try {
        const emailContent = {
            from: `"Recource Management" <${process.env.EMAIL_USER}>`, // sender
            to: bill.userEmail,
            subject: `Payment Confirmation: ${bill.utilityType} - $${bill.amount}`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Payment Confirmation</h2>
          <p>Dear Resident,</p>
          <p>Thank you for your payment. Your bill has been successfully paid.</p>
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #22c55e;">
            <p><strong>Utility Type:</strong> ${bill.utilityType.toUpperCase()}</p>
            <p><strong>Amount Paid:</strong> $${bill.amount.toFixed(2)}</p>
            <p><strong>Payment Date:</strong> ${new Date(bill.paidAt).toLocaleDateString()}</p>
            <p><strong>Payment Method:</strong> ${bill.paymentMethod}</p>
          </div>
          <p>Your receipt has been recorded in your account.</p>
          <p>Best regards,<br>Property Management</p>
        </div>
      `,
        };

        const info = await transporter.sendMail(emailContent);
        console.log(`[Email Service] Payment confirmation sent to ${bill.userEmail}, MessageId: ${info.messageId}`);
    } catch (error) {
        console.error("[Email Service] Error sending payment confirmation:", error);
        throw error;
    }
};
export const sendOtpEmail = async (email, otpCode) => {
    try {
        const mailOptions = {
            from: `"Citiserve" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Your Smart City Account Verification Code",
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2>Verify Your Email</h2>
          <p>Use the following One-Time Password (OTP) to verify your account:</p>
          <h1 style="color: #0070f3; text-align: center;">${otpCode}</h1>
          <p>This code will expire in <strong>10 minutes</strong>.</p>
          <p>If you did not create this account, please ignore this email.</p>
          <p>Best,<br> Cityserve Team</p>
        </div>
      `,
        };

        await transporter.sendMail(mailOptions);
        console.log(`[Email Service] OTP sent to ${email}`);
    } catch (error) {
        console.error("[Email Service] Failed to send OTP:", error);
        throw error;
    }
};