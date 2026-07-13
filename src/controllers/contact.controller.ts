import { Request, Response } from "express";
import { createContact } from "../services/contact.service.js";

export const submitContact = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const contact = await createContact(req.body);

    res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully.",
      inquiryId: contact.inquiryId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};