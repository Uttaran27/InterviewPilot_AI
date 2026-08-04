const Answer = require("../../models/Answer");
const Question = require("../../models/Question");
const Interview = require("../../models/Interview");

const {
  evaluateAnswer,
} = require("../ai/ai.service");

const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const submitAnswer = async (
  userId,
  questionId,
  answerData
) => {
  const question = await Question.findById(
    questionId
  ).populate("interview");

  if (!question) {
    throw createHttpError(
      "Question not found.",
      404
    );
  }

  const interview = question.interview;

  if (!interview) {
    throw createHttpError(
      "Interview not found.",
      404
    );
  }

  if (
    interview.user.toString() !==
    userId.toString()
  ) {
    throw createHttpError(
      "You are not authorized to answer this question.",
      403
    );
  }

  if (interview.status === "abandoned") {
    throw createHttpError(
      "This interview has been abandoned.",
      400
    );
  }

  if (interview.status === "completed") {
    throw createHttpError(
      "This interview has already been completed.",
      400
    );
  }

  if (question.isAnswered) {
    throw createHttpError(
      "This question has already been answered.",
      409
    );
  }

  const existingAnswer = await Answer.findOne({
    question: question._id,
  });

  if (existingAnswer) {
    throw createHttpError(
      "An answer has already been submitted for this question.",
      409
    );
  }

  const evaluation = await evaluateAnswer({
    question: question.question,
    expectedAnswer:
      question.expectedAnswer,
    candidateAnswer:
      answerData.answer,
    topic: question.topic,
    difficulty: question.difficulty,
  });

  const answer = await Answer.create({
    interview: interview._id,
    question: question._id,
    answer: answerData.answer,
    durationSeconds:
      answerData.durationSeconds || 0,
    score: evaluation.score,
    feedback: evaluation.feedback,
    idealAnswer:
      evaluation.idealAnswer,
    strengths:
      evaluation.strengths || [],
    improvements:
      evaluation.improvements || [],
    followUpNeeded:
      evaluation.followUpNeeded || false,
  });

  question.isAnswered = true;
  await question.save();

  const completedQuestions =
    await Question.countDocuments({
      interview: interview._id,
      isAnswered: true,
    });

  const isInterviewComplete =
    completedQuestions >=
    interview.totalQuestions;

  const interviewUpdate = {
    completedQuestions,
    currentQuestionIndex:
      completedQuestions,
    status: isInterviewComplete
      ? "completed"
      : "in_progress",
  };

  if (!interview.startedAt) {
    interviewUpdate.startedAt =
      new Date();
  }

  if (isInterviewComplete) {
    interviewUpdate.completedAt =
      new Date();

    interviewUpdate.reportStatus =
      "not_generated";
  }

  const updatedInterview =
    await Interview.findByIdAndUpdate(
      interview._id,
      {
        $set: interviewUpdate,
      },
      {
        new: true,
        runValidators: true,
      }
    );

  if (!updatedInterview) {
    throw createHttpError(
      "Failed to update interview progress.",
      500
    );
  }

  return {
    answer,
    evaluation,

    interviewProgress: {
      completedQuestions,

      totalQuestions:
        updatedInterview.totalQuestions,

      currentQuestionIndex:
        updatedInterview.currentQuestionIndex,

      status:
        updatedInterview.status,

      isComplete:
        isInterviewComplete,

      reportStatus:
        updatedInterview.reportStatus ||
        "not_generated",
    },

    nextAction: isInterviewComplete
      ? {
          type: "generate_report",
          endpoint: `/api/v1/interviews/${interview._id}/report`,
        }
      : {
          type: "generate_next_question",
          endpoint: `/api/v1/interviews/${interview._id}/next`,
        },
  };
};

module.exports = {
  submitAnswer,
};