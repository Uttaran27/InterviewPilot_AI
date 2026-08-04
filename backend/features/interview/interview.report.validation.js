const Joi = require("joi");

const interviewReportParamsSchema =
  Joi.object({
    interviewId: Joi.string()
      .hex()
      .length(24)
      .required()
      .messages({
        "string.base":
          "Interview ID must be a string.",
        "string.hex":
          "Interview ID must be a valid hexadecimal value.",
        "string.length":
          "Interview ID must contain exactly 24 characters.",
        "any.required":
          "Interview ID is required.",
      }),
  });

module.exports = {
  interviewReportParamsSchema,
};