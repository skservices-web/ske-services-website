import transporter from "../config/mail.js";

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async ({
  to,
  subject,
  html,
}: SendEmailOptions): Promise<void> => {
  await transporter.sendMail({
    from: `"SKE Services" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};


import { getUserEmailTemplate } from "../templates/user-email.template.js";
import { getAdminEmailTemplate } from "../templates/admin-email.template.js";

interface UserEmailProps {
  name: string;
  email: string;
  inquiryId: string;
}

export const sendContactConfirmation = async ({
  name,
  email,
  inquiryId,
}: UserEmailProps): Promise<void> => {
  await sendEmail({
    to: email,
    subject: `We've Received Your Inquiry (${inquiryId})`,
    html: getUserEmailTemplate({
      name,
      inquiryId,
    }),
  });
};

interface AdminEmailProps {
  inquiryId: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
}

export const sendAdminNotification = async (
  data: AdminEmailProps
): Promise<void> => {
  await sendEmail({
    to: process.env.ADMIN_EMAIL!,
    subject: `🚨 New Contact Inquiry - ${data.inquiryId}`,
    html: getAdminEmailTemplate(data),
  });
};