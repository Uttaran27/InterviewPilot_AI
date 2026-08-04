const Interview = require(
  "../../models/Interview"
);

const Question = require(
  "../../models/Question"
);

const Answer = require(
  "../../models/Answer"
);

const createHttpError = (
  message,
  statusCode
) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getInterviewHistory = async (
  userId
) => {
  const interviews =
    await Interview.find({
      user: userId,
      reportStatus: "generated",
    })
      .sort({
        completedAt: -1,
        createdAt: -1,
      })
      .select({
        jobRole: 1,
        experience: 1,
        difficulty: 1,
        interviewType: 1,
        totalQuestions: 1,
        completedQuestions: 1,
        score: 1,
        recommendation: 1,
        reportStatus: 1,
        completedAt: 1,
        createdAt: 1,
      })
      .lean();

  return interviews;
};

const getInterviewHistoryById = async (
  userId,
  interviewId
) => {
  const interview =
    await Interview.findOne({
      _id: interviewId,
      user: userId,
      reportStatus: "generated",
    }).lean();

  if (!interview) {
    throw createHttpError(
      "Interview report history not found.",
      404
    );
  }

  const questions = await Question.find({
    interview: interview._id,
  })
    .sort({
      questionNumber: 1,
    })
    .lean();

  const questionIds = questions.map(
    (question) => question._id
  );

  const answers = await Answer.find({
    interview: interview._id,
    question: {
      $in: questionIds,
    },
  }).lean();

  const answerMap = new Map(
    answers.map((answer) => [
      answer.question.toString(),
      answer,
    ])
  );

  const questionHistory = questions.map(
    (question) => {
      const answer = answerMap.get(
        question._id.toString()
      );

      return {
        id: question._id,
        questionNumber:
          question.questionNumber,
        question: question.question,
        topic:
          question.topic || "General",
        difficulty:
          question.difficulty || "medium",
        generationReason:
          question.generationReason || "",
        hints:
          question.hints || [],
        expectedAnswer:
          question.expectedAnswer || "",

        answer: answer
          ? {
              id: answer._id,
              answer:
                answer.answer || "",
              score:
                answer.score ?? 0,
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
                answer.followUpNeeded ||
                false,
            }
          : null,
      };
    }
  );

  return {
    interview,
    questions: questionHistory,
  };
};

module.exports = {
  getInterviewHistory,
  getInterviewHistoryById,
};