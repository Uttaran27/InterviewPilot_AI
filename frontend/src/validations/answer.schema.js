import { z } from "zod";

export const answerSchema = z.object({
  answer: z
    .string()
    .trim()
    .min(
      10,
      "Answer must contain at least 10 characters."
    )
    .max(
      10000,
      "Answer cannot exceed 10000 characters."
    ),
});