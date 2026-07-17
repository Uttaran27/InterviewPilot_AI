const express = require("express");

const router = express.Router();

const interviewController = require("./interview.controller");

const validate = require("../../middleware/validate");

const { protect } = require("../../middleware/authMiddleware");

const {
  createInterviewSchema,
} = require("./interview.validation");

router.post(
  "/",
  protect,
  validate(createInterviewSchema),
  interviewController.createInterview
);

module.exports = router;