const mapQuestion = (question) => {
  return {
    id: question._id,

    interviewId: question.interview,

    questionNumber: question.questionNumber,

    question: question.question,

    topic: question.topic,

    difficulty: question.difficulty,

    hints: question.hints,

    generationReason:
      question.generationReason,

    isAnswered: question.isAnswered,

    createdAt: question.createdAt,

    updatedAt: question.updatedAt,
  };
};

module.exports = {
  mapQuestion,
};