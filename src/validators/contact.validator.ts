import { body } from "express-validator";

export const contactValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3, max: 80 })
    .withMessage("Name must be between 3 and 80 characters"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Please enter a valid email")
    .normalizeEmail(),

  body("phone")
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Please enter a valid 10 digit mobile number"),

  body("company")
    .optional()
    .trim()
    .isLength({ max: 150 })
    .withMessage("Company name is too long"),

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ min: 15, max: 2000 })
    .withMessage("Message should be between 15 and 2000 characters"),
];