import Contact from "../models/contact.model.js";
import { generateInquiryId } from "../utils/generateInquiryId.js";
import {
  sendAdminNotification,
  sendContactConfirmation,
} from "./email.service.js";

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
}

export const createContact = async (
  data: ContactPayload
): Promise<typeof Contact.prototype> => {
  // Generate Unique Inquiry ID
  const inquiryId = await generateInquiryId();

  // Save Contact in Database
  const contact = await Contact.create({
    inquiryId,
    ...data,
  });

  // Send Confirmation Email to User
  try {
    await sendContactConfirmation({
      name: contact.name,
      email: contact.email,
      inquiryId: contact.inquiryId,
    });

    contact.emailSent = true;
    await contact.save();

    console.log(`✅ User email sent to ${contact.email}`);
  } catch (error) {
    console.error("❌ Failed to send user email:", error);
  }

  // Send Notification Email to Admin
  try {
    await sendAdminNotification({
      inquiryId: contact.inquiryId,
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      company: contact.company,
      message: contact.message,
    });

    contact.adminEmailSent = true;
    await contact.save();

    console.log(`✅ Admin email sent to ${process.env.ADMIN_EMAIL}`);
  } catch (error) {
    console.error("❌ Failed to send admin email:", error);
  }

  return contact;
};
