const {
  createInterviewReport,
  getInterviewReport
} = require("./interview.report.service");

const {
  mapInterviewReport,
} = require("./interview.report.mapper");

const generateInterviewReport = async (
  req,
  res,
  next
) => {
  try {
    const result =
      await createInterviewReport(
        req.user._id,
        req.params.interviewId
      );

    const statusCode =
      result.generatedNow ? 201 : 200;

    return res.status(statusCode).json({
      success: true,

      message: result.generatedNow
        ? "Interview report generated successfully."
        : "Interview report retrieved successfully.",

      data: mapInterviewReport(
        result.interview,
        result.generatedNow
      ),
    });
  } catch (error) {
    next(error);
  }
};

const fetchInterviewReport = async (
  req,
  res,
  next
) => {
  try {
    const result =
      await getInterviewReport(
        req.user._id,
        req.params.interviewId
      );

    return res.status(200).json({
      success: true,
      message:
        "Interview report retrieved successfully.",
      data: mapInterviewReport(
        result.interview,
        false
      ),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateInterviewReport,
  fetchInterviewReport,
};