const Interview = require("../../models/Interview");
const Question = require("../../models/Question");
const Answer = require("../../models/Answer");

const {
  generateFirstQuestion,
  generateNextQuestion,
} = require("../ai/ai.service");

const createHttpError = (
  message,
  statusCode
) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const buildProgress = (
  interview,
  completedQuestions = null
) => {
  const completed =
    completedQuestions ??
    interview.completedQuestions ??
    0;

  const total =
    interview.totalQuestions;

  return {
    completedQuestions: completed,
    totalQuestions: total,
    remainingQuestions: Math.max(
      0,
      total - completed
    ),
    isComplete:
      completed >= total,
  };
};

const createFirstQuestion = async (
  userId,
  interviewId
) => {
  const interview =
    await Interview.findOne({
      _id: interviewId,
      user: userId,
    });

  if (!interview) {
    throw createHttpError(
      "Interview not found.",
      404
    );
  }

  /*
   * Idempotency:
   *
   * If question 1 already exists, return it
   * instead of generating a duplicate question.
   */
  const existingQuestion =
    await Question.findOne({
      interview: interview._id,
      questionNumber: 1,
    });

  if (existingQuestion) {
    const completedQuestions =
      await Question.countDocuments({
        interview: interview._id,
        isAnswered: true,
      });

    return {
      question: existingQuestion,
      created: false,
      progress: buildProgress(
        interview,
        completedQuestions
      ),
    };
  }

  /*
   * Only reject a completed or abandoned
   * interview when question 1 does not exist.
   */
  if (
    interview.status === "completed"
  ) {
    throw createHttpError(
      "This interview has already been completed.",
      409
    );
  }

  if (
    interview.status === "abandoned"
  ) {
    throw createHttpError(
      "This interview has been abandoned.",
      409
    );
  }

  const aiQuestion =
    await generateFirstQuestion(
      interview
    );

  let question;

  try {
    question = await Question.create({
      interview: interview._id,
      questionNumber: 1,
      question:
        aiQuestion.question,
      topic:
        aiQuestion.topic,
      difficulty:
        aiQuestion.difficulty ||
        interview.difficulty,
      expectedAnswer:
        aiQuestion.expectedAnswer,
      hints:
        aiQuestion.hints || [],
      generationReason:
        aiQuestion.reason ||
        "Initial interview question",
      isAnswered: false,
    });
  } catch (error) {
    /*
     * Race-condition protection:
     *
     * The unique index prevents two question 1
     * records from being created simultaneously.
     */
    if (error.code === 11000) {
      const concurrentlyCreatedQuestion =
        await Question.findOne({
          interview: interview._id,
          questionNumber: 1,
        });

      if (
        concurrentlyCreatedQuestion
      ) {
        const completedQuestions =
          await Question.countDocuments({
            interview:
              interview._id,
            isAnswered: true,
          });

        return {
          question:
            concurrentlyCreatedQuestion,
          created: false,
          progress: buildProgress(
            interview,
            completedQuestions
          ),
        };
      }
    }

    throw error;
  }

  /*
   * Mark the interview as started after
   * successfully creating question 1.
   */
  if (
    interview.status === "pending"
  ) {
    interview.status =
      "in_progress";

    interview.startedAt =
      interview.startedAt ||
      new Date();

    interview.currentQuestionIndex =
      0;

    await interview.save();
  }

  return {
    question,
    created: true,
    progress: buildProgress(
      interview,
      0
    ),
  };
};

const createNextQuestion = async (
  userId,
  interviewId
) => {
  const interview =
    await Interview.findOne({
      _id: interviewId,
      user: userId,
    });

  if (!interview) {
    throw createHttpError(
      "Interview not found.",
      404
    );
  }

  if (
    interview.status === "completed"
  ) {
    throw createHttpError(
      "This interview has already been completed.",
      409
    );
  }

  if (
    interview.status === "abandoned"
  ) {
    throw createHttpError(
      "This interview has been abandoned.",
      409
    );
  }

  const questions =
    await Question.find({
      interview: interview._id,
    }).sort({
      questionNumber: 1,
    });

  if (
    questions.length === 0
  ) {
    throw createHttpError(
      "Generate the first question before generating the next question.",
      400
    );
  }

  const latestQuestion =
    questions[
      questions.length - 1
    ];

  if (
    !latestQuestion.isAnswered
  ) {
    throw createHttpError(
      "Answer the current question before generating the next question.",
      400
    );
  }

  const completedQuestions =
    questions.filter(
      (question) =>
        question.isAnswered
    ).length;

  if (
    completedQuestions >=
    interview.totalQuestions
  ) {
    throw createHttpError(
      "All interview questions have already been completed.",
      409
    );
  }

  const nextQuestionNumber =
    latestQuestion.questionNumber +
    1;

  /*
   * Prevent generation beyond the selected
   * number of questions.
   */
  if (
    nextQuestionNumber >
    interview.totalQuestions
  ) {
    throw createHttpError(
      "The selected number of interview questions has been reached.",
      409
    );
  }

  /*
   * Idempotency:
   *
   * If the next question already exists,
   * return it instead of generating another.
   */
  const existingNextQuestion =
    await Question.findOne({
      interview: interview._id,
      questionNumber:
        nextQuestionNumber,
    });

  if (
    existingNextQuestion
  ) {
    return {
      question:
        existingNextQuestion,
      progress: buildProgress(
        interview,
        completedQuestions
      ),
    };
  }

  const questionIds =
    questions.map(
      (question) =>
        question._id
    );

  const answers =
    await Answer.find({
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

  const previousQuestions =
    questions.map((question) => {
      const savedAnswer =
        answerMap.get(
          question._id.toString()
        );

      return {
        questionNumber:
          question.questionNumber,

        question:
          question.question,

        topic:
          question.topic,

        difficulty:
          question.difficulty,

        answer:
          savedAnswer?.answer ||
          "",

        score:
          savedAnswer?.score ??
          0,

        feedback:
          savedAnswer?.feedback ||
          "",

        strengths:
          savedAnswer?.strengths ||
          [],

        improvements:
          savedAnswer?.improvements ||
          [],
      };
    });

  const latestAnswer =
    answerMap.get(
      latestQuestion._id.toString()
    );

  if (!latestAnswer) {
    throw createHttpError(
      "Evaluation for the latest answer was not found.",
      404
    );
  }

  const latestEvaluation = {
    score:
      latestAnswer.score,

    feedback:
      latestAnswer.feedback,

    strengths:
      latestAnswer.strengths ||
      [],

    improvements:
      latestAnswer.improvements ||
      [],

    followUpNeeded:
      latestAnswer.followUpNeeded ||
      false,
  };

  const aiQuestion =
    await generateNextQuestion({
      interview,
      previousQuestions,
      latestEvaluation,
    });

  let question;

  try {
    question =
      await Question.create({
        interview:
          interview._id,

        questionNumber:
          nextQuestionNumber,

        question:
          aiQuestion.question,

        topic:
          aiQuestion.topic,

        difficulty:
          aiQuestion.difficulty ||
          interview.difficulty,

        expectedAnswer:
          aiQuestion.expectedAnswer,

        hints:
          aiQuestion.hints ||
          [],

        generationReason:
          aiQuestion.reason ||
          "Adaptive follow-up question",

        isAnswered: false,
      });
  } catch (error) {
    /*
     * Race-condition protection for
     * simultaneous next-question requests.
     */
    if (error.code === 11000) {
      const concurrentlyCreatedQuestion =
        await Question.findOne({
          interview:
            interview._id,

          questionNumber:
            nextQuestionNumber,
        });

      if (
        concurrentlyCreatedQuestion
      ) {
        return {
          question:
            concurrentlyCreatedQuestion,

          progress:
            buildProgress(
              interview,
              completedQuestions
            ),
        };
      }
    }

    throw error;
  }

  /*
   * questionNumber is one-based, while
   * currentQuestionIndex is zero-based.
   */
  interview.currentQuestionIndex =
    nextQuestionNumber - 1;

  await interview.save();

  return {
    question,
    progress: buildProgress(
      interview,
      completedQuestions
    ),
  };
};

module.exports = {
  createFirstQuestion,
  createNextQuestion,
};