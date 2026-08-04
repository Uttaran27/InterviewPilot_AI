import { z } from "zod";

export const interviewSchema = z.object({
  difficulty: z.enum(
    ["easy", "medium", "hard"],
    {
      message: "Please select a difficulty level.",
    }
  ),

  interviewType: z.enum(
    ["technical", "hr", "behavioral"],
    {
      message: "Please select an interview type.",
    }
  ),

  totalQuestions: z
    .number({
      required_error:
        "Please select the number of questions.",
      invalid_type_error:
        "Number of questions must be a number.",
    })
    .refine(
      (value) => value === 5 || value === 10,
      {
        message:
          "Please select either 5 or 10 questions.",
      }
    ),
});