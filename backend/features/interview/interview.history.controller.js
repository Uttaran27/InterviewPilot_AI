const asyncHandler = require(
  "../../utils/asyncHandler"
);

const {
  getInterviewHistory,
  getInterviewHistoryById,
} = require(
  "./interview.history.service"
);

const fetchInterviewHistory =
  asyncHandler(async (req, res) => {
    const interviews =
      await getInterviewHistory(
        req.user._id
      );

    return res.status(200).json({
      success: true,
      message:
        "Interview history retrieved successfully.",
      data: {
        interviews,
        count: interviews.length,
      },
    });
  });

const fetchInterviewHistoryById =
  asyncHandler(async (req, res) => {
    const history =
      await getInterviewHistoryById(
        req.user._id,
        req.params.interviewId
      );

    return res.status(200).json({
      success: true,
      message:
        "Interview history retrieved successfully.",
      data: history,
    });
  });

module.exports = {
  fetchInterviewHistory,
  fetchInterviewHistoryById,
};