const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../../middleware/authMiddleware");

const validate =
  require("../../middleware/validate");

const {
  submitAnswerParamsSchema,
  submitAnswerBodySchema,
} = require("./answer.validation");

const answerController =
  require("./answer.controller");

router.post(
  "/:questionId/answer",
  protect,
  validate(submitAnswerParamsSchema, "params"),
  validate(submitAnswerBodySchema),
  answerController.submitQuestionAnswer
);

module.exports = router;