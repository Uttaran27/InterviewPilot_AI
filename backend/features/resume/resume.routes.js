const express = require("express");

const router = express.Router();

const upload = require("../../config/multer");

const {
  protect,
} = require("../../middleware/authMiddleware");

const {
  uploadResume,
  getLatestResume,
  getResumeHistory,
} = require("./resume.controller");

router.post(
  "/upload",
  protect,
  upload.single("resume"),
  uploadResume
);

router.get(
  "/latest",
  protect,
  getLatestResume
);

router.get(
  "/",
  protect,
  getResumeHistory
);

module.exports = router;