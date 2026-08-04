const asyncHandler = require("../../utils/asyncHandler");

const {
  submitAnswer,
} = require("./answer.service");

const {
  mapAnswerResult,
} = require("./answer.mapper");

const submitQuestionAnswer = asyncHandler(
  async (req, res) => {
    const result = await submitAnswer(
      req.user._id || req.user.id,
      req.params.questionId,
      req.body
    );

    return res.status(201).json({
      success: true,
      message:
        "Answer submitted and evaluated successfully.",
      data: mapAnswerResult(result),
    });
  }
);

module.exports = {
  submitQuestionAnswer,
};