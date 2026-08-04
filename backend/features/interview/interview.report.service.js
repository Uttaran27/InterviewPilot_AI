const Interview = require("../../models/Interview");
const Question = require("../../models/Question");
const Answer = require("../../models/Answer");

const {
  generateInterviewReport,
} = require("../ai/ai.service");

const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const mapExistingReport = (interview) => ({
  overallScore: interview.score,
  overallFeedback: interview.overallFeedback,
  recommendation: interview.recommendation,
  strengthSummary: interview.strengthSummary || [],
  improvementSummary:
    interview.improvementSummary || [],
  learningRoadmap: interview.learningRoadmap || [],
  performanceSummary:
    interview.performanceSummary || "",
  topicScores: interview.topicScores || [],
});

const createInterviewReport = async (
  userId,
  interviewId
) => {
  const interview = await Interview.findOne({
    _id: interviewId,
    user: userId,
  });

  if (!interview) {
    throw createHttpError(
      "Interview not found.",
      404
    );
  }

  if (interview.status === "abandoned") {
    throw createHttpError(
      "A report cannot be generated for an abandoned interview.",
      400
    );
  }

  if (interview.status !== "completed") {
    throw createHttpError(
      "Complete the interview before generating the report.",
      400
    );
  }

  // Return the existing report without calling the AI again.
  if (interview.reportStatus === "generated") {
    return {
      interview,
      report: mapExistingReport(interview),
      generatedNow: false,
    };
  }

  if (interview.reportStatus === "generating") {
    throw createHttpError(
      "The interview report is currently being generated.",
      409
    );
  }

  const questions = await Question.find({
    interview: interview._id,
  }).sort({
    questionNumber: 1,
  });

  if (!questions.length) {
    throw createHttpError(
      "No interview questions were found.",
      400
    );
  }

  if (
    questions.length <
    interview.totalQuestions
  ) {
    throw createHttpError(
      `The interview requires ${interview.totalQuestions} questions, but only ${questions.length} have been generated.`,
      400
    );
  }

  const selectedQuestions = questions.slice(
    0,
    interview.totalQuestions
  );

  const questionIds = selectedQuestions.map(
    (question) => question._id
  );

  const answers = await Answer.find({
    interview: interview._id,
    question: {
      $in: questionIds,
    },
  });

  const answerMap = new Map(
    answers.map((answer) => [
      answer.question.toString(),
      answer,
    ])
  );

  const unansweredQuestion =
    selectedQuestions.find(
      (question) =>
        !question.isAnswered ||
        !answerMap.has(
          question._id.toString()
        )
    );

  if (unansweredQuestion) {
    throw createHttpError(
      `Question ${unansweredQuestion.questionNumber} has not been answered.`,
      400
    );
  }

  if (
    answers.length <
    interview.totalQuestions
  ) {
    throw createHttpError(
      `The interview requires ${interview.totalQuestions} answers, but only ${answers.length} were found.`,
      400
    );
  }

  const questionsAndAnswers =
    selectedQuestions.map((question) => {
      const answer = answerMap.get(
        question._id.toString()
      );

      return {
        questionNumber:
          question.questionNumber,

        question:
          question.question,

        topic:
          question.topic || "General",

        difficulty:
          question.difficulty || "medium",

        expectedAnswer:
          question.expectedAnswer || "",

        answer:
          answer.answer,

        score:
          answer.score,

        feedback:
          answer.feedback || "",

        idealAnswer:
          answer.idealAnswer || "",

        strengths:
          answer.strengths || [],

        improvements:
          answer.improvements || [],

        durationSeconds:
          answer.durationSeconds || 0,

        followUpNeeded:
          answer.followUpNeeded || false,
      };
    });

  // Atomically claim report generation.
  // This prevents two requests from generating the same report.
  const claimedInterview =
    await Interview.findOneAndUpdate(
      {
        _id: interview._id,
        user: userId,
        status: "completed",
        reportStatus: {
          $in: [
            "not_generated",
            "failed",
          ],
        },
      },
      {
        $set: {
          reportStatus: "generating",
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

  if (!claimedInterview) {
    const latestInterview =
      await Interview.findOne({
        _id: interview._id,
        user: userId,
      });

    if (
      latestInterview?.reportStatus ===
      "generated"
    ) {
      return {
        interview: latestInterview,
        report:
          mapExistingReport(
            latestInterview
          ),
        generatedNow: false,
      };
    }

    if (
      latestInterview?.reportStatus ===
      "generating"
    ) {
      throw createHttpError(
        "The interview report is currently being generated.",
        409
      );
    }

    throw createHttpError(
      "Unable to start interview report generation.",
      500
    );
  }

  try {
    const report =
      await generateInterviewReport({
        interview: claimedInterview,
        questionsAndAnswers,
      });

    const updatedInterview =
      await Interview.findByIdAndUpdate(
        claimedInterview._id,
        {
          $set: {
            score:
              report.overallScore,

            overallFeedback:
              report.overallFeedback,

            recommendation:
              report.recommendation,

            strengthSummary:
              report.strengthSummary || [],

            improvementSummary:
              report.improvementSummary || [],

            learningRoadmap:
              report.learningRoadmap || [],

            performanceSummary:
              report.performanceSummary || "",

            topicScores:
              report.topicScores || [],

            completedQuestions:
              claimedInterview.totalQuestions,

            currentQuestionIndex:
              claimedInterview.totalQuestions,

            status: "completed",

            reportStatus: "generated",

            completedAt:
              claimedInterview.completedAt ||
              new Date(),
          },
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedInterview) {
      throw createHttpError(
        "Failed to save the interview report.",
        500
      );
    }

    return {
      interview: updatedInterview,
      report:
        mapExistingReport(
          updatedInterview
        ),
      generatedNow: true,
    };
  } catch (error) {
    await Interview.findByIdAndUpdate(
      claimedInterview._id,
      {
        $set: {
          reportStatus: "failed",
        },
      }
    );

    throw error;
  }
};

const getInterviewReport = async (
  userId,
  interviewId
) => {
  const interview = await Interview.findOne({
    _id: interviewId,
    user: userId,
  });

  if (!interview) {
    throw createHttpError(
      "Interview not found.",
      404
    );
  }

  if (interview.status === "abandoned") {
    throw createHttpError(
      "A report is not available for an abandoned interview.",
      400
    );
  }

  if (interview.status !== "completed") {
    throw createHttpError(
      "Complete the interview before viewing the report.",
      400
    );
  }

  if (
    interview.reportStatus ===
    "not_generated"
  ) {
    throw createHttpError(
      "The interview report has not been generated yet.",
      404
    );
  }

  if (
    interview.reportStatus ===
    "generating"
  ) {
    throw createHttpError(
      "The interview report is currently being generated.",
      409
    );
  }

  if (interview.reportStatus === "failed") {
    throw createHttpError(
      "Interview report generation failed. Please generate the report again.",
      409
    );
  }

  if (interview.reportStatus !== "generated") {
    throw createHttpError(
      "The interview report is unavailable.",
      400
    );
  }

  return {
    interview,
    report: mapExistingReport(interview),
  };
};

module.exports = {
  createInterviewReport,
  getInterviewReport,
};