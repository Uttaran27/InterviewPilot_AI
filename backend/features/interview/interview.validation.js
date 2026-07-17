const Joi = require("joi");

const createInterviewSchema = Joi.object({
  resumeId: Joi.string()
    .hex()
    .length(24)
    .required(),

  difficulty: Joi.string()
    .valid("Easy", "Medium", "Hard")
    .default("Medium"),

  interviewType: Joi.string()
    .valid(
      "Technical",
      "HR",
      "Behavioral"
    )
    .default("Technical"),

  totalQuestions: Joi.number()
    .integer()
    .min(5)
    .max(20)
    .required(),
});

module.exports = {
  createInterviewSchema,
};