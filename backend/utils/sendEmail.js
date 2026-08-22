import nodemailer from "nodemailer";

let transporter = null;

function getTransporter() {
    if (transporter) return transporter;

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const fromEmail = process.env.EMAIL_FROM || "no-reply@medicare360.com";

    if (smtpHost && smtpUser && smtpPass) {
        transporter = nodemailer.createTransport({
            host: smtpHost,
            port: Number(smtpPort) || 587,
            secure: Number(smtpPort) === 465,
            auth: {
                user: smtpUser,
                pass: smtpPass,
            },
        });
        console.log("📧 Nodemailer configured with SMTP:", smtpHost);
    } else {
        console.warn(
            "⚠️  SMTP credentials not configured. Emails will be logged to console only. " +
            "Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env to enable real emails."
        );
        transporter = {
            sendMail: async (mailOptions) => {
                console.log("📧 [EMAIL SIMULATION]");
                console.log("   To:", mailOptions.to);
                console.log("   Subject:", mailOptions.subject);
                console.log("   Body:", mailOptions.text || mailOptions.html);
                return { messageId: `sim_${Date.now()}`, response: "Simulated email sent" };
            },
        };
    }

    return transporter;
}

export const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_FROM || "MediCare360 <no-reply@medicare360.com>",
            to,
            subject,
            text,
            html,
        };

        const result = await getTransporter().sendMail(mailOptions);
        return { success: true, messageId: result.messageId };
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, error: error.message };
    }
};

export const sendAppointmentConfirmation = async (patientEmail, patientName, appointment) => {
    const doctorName = appointment.doctor?.name || "your doctor";
    const date = appointment.date
        ? new Date(appointment.date).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
          })
        : "TBD";
    const time = appointment.time || "TBD";

    const subject = `Appointment Confirmed - MediCare360`;
    const text = `Dear ${patientName},\n\nYour appointment has been confirmed.\n\nDoctor: ${doctorName}\nDate: ${date}\nTime: ${time}\nStatus: ${appointment.status}\n\nPlease arrive 15 minutes early.\n\nBest regards,\nMediCare360 Team`;
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; color: #1e293b;">
            <h2 style="color: #2563eb;">Appointment Confirmed</h2>
            <p>Dear ${patientName},</p>
            <p>Your appointment with <strong>${doctorName}</strong> has been confirmed.</p>
            <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
                <tr style="background: #f1f5f9;"><td style="padding: 10px; font-weight: bold; width: 40%;">Doctor</td><td style="padding: 10px;">${doctorName}</td></tr>
                <tr><td style="padding: 10px; font-weight: bold;">Date</td><td style="padding: 10px;">${date}</td></tr>
                <tr style="background: #f1f5f9;"><td style="padding: 10px; font-weight: bold;">Time</td><td style="padding: 10px;">${time}</td></tr>
                <tr><td style="padding: 10px; font-weight: bold;">Status</td><td style="padding: 10px; text-transform: capitalize;">${appointment.status}</td></tr>
            </table>
            <p>Please arrive 15 minutes before your scheduled time.</p>
            <p>Best regards,<br>MediCare360 Team</p>
        </div>
    `;

    return sendEmail({ to: patientEmail, subject, text, html });
};

export const sendAppointmentReminder = async (patientEmail, patientName, appointment) => {
    const doctorName = appointment.doctor?.name || "your doctor";
    const date = appointment.date
        ? new Date(appointment.date).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
          })
        : "TBD";
    const time = appointment.time || "TBD";

    const subject = `Appointment Reminder - Tomorrow at ${time}`;
    const text = `Dear ${patientName},\n\nThis is a friendly reminder that you have an appointment tomorrow.\n\nDoctor: ${doctorName}\nDate: ${date}\nTime: ${time}\n\nPlease arrive 15 minutes early.\n\nBest regards,\nMediCare360 Team`;
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; color: #1e293b;">
            <h2 style="color: #f59e0b;">Appointment Reminder</h2>
            <p>Dear ${patientName},</p>
            <p>This is a friendly reminder that you have an appointment <strong>tomorrow</strong>.</p>
            <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
                <tr style="background: #fef3c7;"><td style="padding: 10px; font-weight: bold; width: 40%;">Doctor</td><td style="padding: 10px;">${doctorName}</td></tr>
                <tr><td style="padding: 10px; font-weight: bold;">Date</td><td style="padding: 10px;">${date}</td></tr>
                <tr style="background: #fef3c7;"><td style="padding: 10px; font-weight: bold;">Time</td><td style="padding: 10px;">${time}</td></tr>
            </table>
            <p>Please arrive 15 minutes before your scheduled time.</p>
            <p>Best regards,<br>MediCare360 Team</p>
        </div>
    `;

    return sendEmail({ to: patientEmail, subject, text, html });
};

export const sendLabReportReady = async (patientEmail, patientName, labReport) => {
    const testName = labReport.testName || "your lab test";
    const doctorName = labReport.doctor?.name || "your doctor";

    const subject = `Lab Report Ready - ${testName}`;
    const text = `Dear ${patientName},\n\nYour lab report for "${testName}" has been finalized and is now available.\n\nDoctor: ${doctorName}\nStatus: ${labReport.status}\n\nLog in to your MediCare360 dashboard to view the full report.\n\nBest regards,\nMediCare360 Team`;
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; color: #1e293b;">
            <h2 style="color: #059669;">Lab Report Ready</h2>
            <p>Dear ${patientName},</p>
            <p>Your lab report for <strong>"${testName}"</strong> has been finalized and is now available.</p>
            <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
                <tr style="background: #d1fae5;"><td style="padding: 10px; font-weight: bold; width: 40%;">Test Name</td><td style="padding: 10px;">${testName}</td></tr>
                <tr><td style="padding: 10px; font-weight: bold;">Doctor</td><td style="padding: 10px;">${doctorName}</td></tr>
                <tr style="background: #d1fae5;"><td style="padding: 10px; font-weight: bold;">Status</td><td style="padding: 10px; text-transform: capitalize;">${labReport.status}</td></tr>
            </table>
            <p>Log in to your <strong>MediCare360 dashboard</strong> to view the full report and results.</p>
            <p>Best regards,<br>MediCare360 Team</p>
        </div>
    `;

    return sendEmail({ to: patientEmail, subject, text, html });
};

export const sendPasswordChangedEmail = async (userEmail, userName) => {
    const subject = "Password Changed - MediCare360";
    const text = `Dear ${userName},\n\nYour MediCare360 account password has been successfully changed.\n\nIf you did not make this change, please contact support immediately.\n\nBest regards,\nMediCare360 Team`;
    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; color: #1e293b;">
            <h2 style="color: #2563eb;">Password Changed</h2>
            <p>Dear ${userName},</p>
            <p>Your MediCare360 account password has been <strong>successfully changed</strong>.</p>
            <p style="color: #dc2626; font-weight: bold;">If you did not make this change, please contact support immediately.</p>
            <p>Best regards,<br>MediCare360 Team</p>
        </div>
    `;

    return sendEmail({ to: userEmail, subject, text, html });
};
