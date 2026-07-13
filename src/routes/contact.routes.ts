import { Router } from "express";

import { submitContact } from "../controllers/contact.controller.js";

import { contactValidation } from "../validators/contact.validator.js";

import validate from "../middlewares/validate.middleware.js";

const router = Router();

router.post(
  "/contact",
  contactValidation,
  validate,
  submitContact
);

export default router;