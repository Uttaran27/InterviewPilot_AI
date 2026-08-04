const Joi = require("joi");

const interviewIdSchema = Joi.object({
  interviewId: Joi.string()
    .hex()
    .length(24)
    .required()
    .messages({
      "string.empty":
        "Interview ID is required.",
      "string.hex":
        "Interview ID must be a valid MongoDB ObjectId.",
      "string.length":
        "Interview ID must be a valid MongoDB ObjectId.",
      "any.required":
        "Interview ID is required.",
    }),
});

module.exports = {
  interviewIdSchema,
};