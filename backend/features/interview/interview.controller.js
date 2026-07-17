const interviewService = require("./interview.service");
const asyncHandler = require("../../utils/asyncHandler");

const createInterview = asyncHandler(async (req, res) => {
  const interview = await interviewService.createInterview(
    req.user.id,
    req.body
  );

  return res.status(201).json({
    success: true,
    message: "Interview created successfully.",
    data: interview,
  });
});

module.exports = {
  createInterview,
};