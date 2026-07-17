const Interview = require("../../models/Interview");
const Question = require("../../models/Question");

const {
  generateFirstQuestion,
} = require("../ai/ai.service");

const createFirstQuestion = async (
  userId,
  interviewId
) => {
  const interview = await Interview.findOne({
    _id: interviewId,
    user: userId,
  });

  if (!interview) {
    throw new Error("Interview not found.");
  }

  const existingQuestion =
    await Question.findOne({
      interview: interviewId,
      questionNumber: 1,
    });

  if (existingQuestion) {
    return existingQuestion;
  }

  const aiQuestion =
    await generateFirstQuestion(interview);

  const question = await Question.create({
    interview: interview._id,

    questionNumber: 1,

    question: aiQuestion.question,

    topic: aiQuestion.topic,

    difficulty: interview.difficulty,

    expectedAnswer:
      aiQuestion.expectedAnswer,

    hints: aiQuestion.hints,
  });

  return question;
};

module.exports = {
  createFirstQuestion,
};