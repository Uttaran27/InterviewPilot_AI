const asyncHandler = require("../../utils/asyncHandler");

const {
  createFirstQuestion,
  createNextQuestion,
} = require("./question.service");

const {
  mapQuestion,
} = require("./question.mapper");

const generateFirstQuestion = asyncHandler(
  async (req, res) => {
    const result = await createFirstQuestion(
      req.user._id,
      req.params.interviewId
    );

    return res
      .status(result.created ? 201 : 200)
      .json({
        success: true,

        message: result.created
          ? "First interview question generated successfully."
          : "First interview question retrieved successfully.",

        data: {
          question: mapQuestion(result.question),
          progress: result.progress,
        },

        meta: {
          created: result.created,
        },
      });
  }
);

const generateNextQuestion = asyncHandler(
  async (req, res) => {
    const result = await createNextQuestion(
      req.user._id,
      req.params.interviewId
    );

    return res.status(201).json({
      success: true,
      message:
        "Next interview question generated successfully.",

      data: {
        question: mapQuestion(result.question),
        progress: result.progress,
      },
    });
  }
);

module.exports = {
  generateFirstQuestion,
  generateNextQuestion,
};