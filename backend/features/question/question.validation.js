const Joi = require("joi");

const interviewIdSchema = Joi.object({
  interviewId: Joi.string()
    .hex()
    .length(24)
    .required(),
});

module.exports = {
  interviewIdSchema,
};