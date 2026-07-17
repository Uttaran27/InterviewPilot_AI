const asyncHandler = require("../../utils/asyncHandler");

const {
  createFirstQuestion,
} = require("./question.service");

const {
  mapQuestion,
} = require("./question.mapper");

const generateFirstQuestion =
  asyncHandler(async (req, res) => {
    const question =
      await createFirstQuestion(
        req.user._id,
        req.params.interviewId
      );

    res.status(201).json({
      success: true,
      message:
        "First interview question generated successfully.",
      data: mapQuestion(question),
    });
  });

module.exports = {
  generateFirstQuestion,
};