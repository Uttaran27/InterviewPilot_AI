const Joi = require("joi");

const submitAnswerParamsSchema = Joi.object({
  questionId: Joi.string()
    .hex()
    .length(24)
    .required()
    .messages({
      "string.empty": "Question ID is required.",
      "string.hex":
        "Question ID must be a valid MongoDB ObjectId.",
      "string.length":
        "Question ID must be 24 characters long.",
      "any.required": "Question ID is required.",
    }),
});

const submitAnswerBodySchema = Joi.object({
  answer: Joi.string()
    .trim()
    .min(10)
    .max(10000)
    .required()
    .messages({
      "string.empty": "Answer is required.",
      "string.min":
        "Answer must contain at least 10 characters.",
      "string.max":
        "Answer cannot exceed 10000 characters.",
      "any.required": "Answer is required.",
    }),

  durationSeconds: Joi.number()
    .integer()
    .min(0)
    .default(0)
    .messages({
      "number.base":
        "Duration must be a number.",
      "number.integer":
        "Duration must be an integer.",
      "number.min":
        "Duration cannot be negative.",
    }),
});

module.exports = {
  submitAnswerParamsSchema,
  submitAnswerBodySchema,
};