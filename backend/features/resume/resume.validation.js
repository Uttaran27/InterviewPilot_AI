const Joi = require("joi");

exports.uploadResumeSchema = Joi.object({
  body: Joi.object({}),
});