const Joi = require("joi");

const createInterviewSchema = Joi.object({
  resumeId: Joi.string()
    .hex()
    .length(24)
    .required()
    .messages({
      "string.hex":
        "Resume ID must be a valid ObjectId.",
      "string.length":
        "Resume ID must be 24 characters.",
      "any.required":
        "Resume ID is required.",
    }),

  difficulty: Joi.string()
    .valid("easy", "medium", "hard")
    .default("medium")
    .messages({
      "any.only":
        'Difficulty must be one of "easy", "medium", or "hard".',
    }),

  interviewType: Joi.string()
    .valid(
      "technical",
      "hr",
      "behavioral"
    )
    .default("technical")
    .messages({
      "any.only":
        'Interview type must be one of "technical", "hr", or "behavioral".',
    }),

  totalQuestions: Joi.number()
    .integer()
    .valid(5, 10)
    .required()
    .messages({
      "number.base":
        "Total questions must be a number.",
      "number.integer":
        "Total questions must be a whole number.",
      "any.only":
        "Total questions must be either 5 or 10.",
      "any.required":
        "Total questions is required.",
    }),
});

module.exports = {
  createInterviewSchema,
};