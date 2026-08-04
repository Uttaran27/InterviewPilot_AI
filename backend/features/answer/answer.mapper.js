const mapAnswer = (answer) => {
  return {
    id: answer._id,
    interviewId: answer.interview,
    questionId: answer.question,
    answer: answer.answer,
    score: answer.score,
    feedback: answer.feedback,
    idealAnswer: answer.idealAnswer,
    strengths: answer.strengths,
    improvements: answer.improvements,
    durationSeconds: answer.durationSeconds,
    answeredAt: answer.answeredAt,
    createdAt: answer.createdAt,
    updatedAt: answer.updatedAt,
  };
};

const mapAnswerResult = (result) => {
  return {
    answer: mapAnswer(result.answer),

    followUpNeeded:
      result.evaluation.followUpNeeded,

    interviewProgress: {
      completedQuestions:
        result.interviewProgress.completedQuestions,

      totalQuestions:
        result.interviewProgress.totalQuestions,

      currentQuestionIndex:
        result.interviewProgress.currentQuestionIndex,

      status:
        result.interviewProgress.status,

      isComplete:
        result.interviewProgress.isComplete,
    },
  };
};

module.exports = {
  mapAnswer,
  mapAnswerResult,
};