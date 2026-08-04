const express = require("express");

const router = express.Router();

const interviewController = require("./interview.controller");

const validate = require("../../middleware/validate");

const { protect } = require("../../middleware/authMiddleware");

const {
  createInterviewSchema,
} = require("./interview.validation");

const {
  generateInterviewReport,
  fetchInterviewReport,
} = require("./interview.report.controller");

const {
  interviewReportParamsSchema,
} = require("./interview.report.validation");

const {
  fetchInterviewHistory,
  fetchInterviewHistoryById,
} = require(
  "./interview.history.controller"
);

router.post(
  "/",
  protect,
  validate(createInterviewSchema),
  interviewController.createInterview
);

router.post(
  "/:interviewId/report",
  protect,
  validate(
    interviewReportParamsSchema,
    "params"
  ),
  generateInterviewReport,
);

router.get(
  "/:interviewId/report",
  protect,
  validate(
    interviewReportParamsSchema,
    "params"
  ),
  fetchInterviewReport
);

router.get(
  "/history",
  protect,
  fetchInterviewHistory
);

router.get(
  "/:interviewId/history",
  protect,
  validate(
    interviewReportParamsSchema,
    "params"
  ),
  fetchInterviewHistoryById
);

module.exports = router;