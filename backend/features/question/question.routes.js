const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../../middleware/authMiddleware");

const validate =
  require("../../middleware/validate");

const {
  interviewIdSchema,
} = require("./question.validation");

const questionController =
  require("./question.controller");

router.post(
  "/:interviewId/first",
  protect,
  validate(interviewIdSchema, "params"),
  questionController.generateFirstQuestion
);

router.post(
  "/:interviewId/next",
  protect,
  validate(interviewIdSchema, "params"),
  questionController.generateNextQuestion
);

module.exports = router;