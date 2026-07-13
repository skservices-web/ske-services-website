import { Schema, model, Document } from "mongoose";

export interface IContact extends Document {
  inquiryId: string;

  name: string;

  email: string;

  phone: string;

  company?: string;

  message: string;

  status: "new" | "contacted" | "in-progress" | "completed" | "closed";

  source: "website";

  emailSent: boolean;

  adminEmailSent: boolean;

  createdAt: Date;

  updatedAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    inquiryId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    company: {
      type: String,
      trim: true,
      default: "",
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "new",
        "contacted",
        "in-progress",
        "completed",
        "closed",
      ],
      default: "new",
    },

    source: {
      type: String,
      default: "website",
    },

    emailSent: {
      type: Boolean,
      default: false,
    },

    adminEmailSent: {
      type: Boolean,
      default: false,
    },

  },
  {
    timestamps: true,
  }
);

const Contact = model<IContact>("Contact", ContactSchema);

export default Contact;