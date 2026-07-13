import Counter from "../models/counter.model.js";

export const generateInquiryId = async (): Promise<string> => {
  const now = new Date();

  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}${String(now.getDate()).padStart(2, "0")}`;

  const counter = await Counter.findOneAndUpdate(
    { date },
    { $inc: { sequence: 1 } },
    {
      new: true,
      upsert: true,
    }
  );

  const sequence = String(counter.sequence).padStart(6, "0");

  return `SKE-${date}-${sequence}`;
};