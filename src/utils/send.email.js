
import emailTransporter from "../config/email.config.js";

const sendEmail = async ({
  to,
  subject,
  html,
  text,
}) => {
  try {
    if (!to || !subject || (!html && !text)) {
      throw new Error("Recipient, subject and email content are required");
    }

    const response = await emailTransporter.sendMail({
      from: `"My E-Commerce Store" <${process.env.EMAIL_FROM}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Email sent successfully:", response.messageId);

    return {
      success: true,
      messageId: response.messageId,
    };

  } catch (error) {
    console.error("Email sending failed:", error.message);
    throw error;
  }
};

export default sendEmail;
