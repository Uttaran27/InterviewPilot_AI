import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { answerSchema } from "../validations/answer.schema";

import {
  useFirstQuestion,
  useGenerateInterviewReport,
  useGenerateNextQuestion,
  useSubmitAnswer,
} from "../hooks/useInterview";

const InterviewSession = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] =
    useState(null);

  const [evaluation, setEvaluation] =
    useState(null);

  const [progress, setProgress] =
    useState(null);

  const [questionStartedAt, setQuestionStartedAt] =
    useState(Date.now());

  /*
   * React Query loads the first question.
   *
   * The API returns:
   *
   * {
   *   question,
   *   progress
   * }
   */
  const {
    data: firstQuestionData,
    isPending: isLoadingFirstQuestion,
    isError: isFirstQuestionError,
    error: firstQuestionError,
  } = useFirstQuestion(interviewId);

  const {
    mutateAsync: generateNextQuestion,
    isPending: isGeneratingNextQuestion,
  } = useGenerateNextQuestion();

  const {
    mutateAsync: submitAnswer,
    isPending: isSubmittingAnswer,
  } = useSubmitAnswer();

  const {
    mutateAsync: generateReport,
    isPending: isGeneratingReport,
  } = useGenerateInterviewReport();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(answerSchema),
    defaultValues: {
      answer: "",
    },
  });

  /*
   * Initialise the first question and progress.
   *
   * Do not replace the current question after the
   * user has already moved to question 2, 3, etc.
   */
  useEffect(() => {
    if (
      !firstQuestionData ||
      currentQuestion
    ) {
      return;
    }

    setCurrentQuestion(
      firstQuestionData.question
    );

    setProgress(
      firstQuestionData.progress
    );

    setQuestionStartedAt(Date.now());
  }, [
    firstQuestionData,
    currentQuestion,
  ]);

  useEffect(() => {
    if (!isFirstQuestionError) {
      return;
    }

    toast.error(
      firstQuestionError?.response?.data?.message ||
        "Unable to load the first interview question."
    );
  }, [
    isFirstQuestionError,
    firstQuestionError,
  ]);

  const handleGenerateReport = async () => {
  if (!interviewId) {
    toast.error(
      "Interview information is missing."
    );
    return;
  }

  try {
    const response =
      await generateReport(interviewId);

    toast.success(
      response.message ||
        "Interview report generated successfully."
    );

    navigate(`/report/${interviewId}`, {
      replace: true,
    });
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
        "Unable to generate the interview report."
    );
  }
};

  const onSubmit = async (values) => {
    if (!currentQuestion?.id) {
      toast.error(
        "Question information is missing."
      );
      return;
    }

    const durationSeconds = Math.max(
      0,
      Math.floor(
        (Date.now() - questionStartedAt) /
          1000
      )
    );

    try {
      const response = await submitAnswer({
        questionId: currentQuestion.id,
        answer: values.answer,
        durationSeconds,
      });

      const answerEvaluation =
        response.data.answer;

      const interviewProgress =
        response.data.interviewProgress;

      setEvaluation(answerEvaluation);
      setProgress(interviewProgress);

      reset();

      if (interviewProgress.isComplete) {
        toast.success(
          "Interview completed. Your report is ready to generate."
        );
      } else {
        toast.success(
          response.message ||
            "Answer submitted and evaluated successfully."
        );
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to submit your answer."
      );
    }
  };

  const handleNextAction = async () => {
    if (!progress) {
      toast.error(
        "Interview progress is unavailable."
      );
      return;
    }

    /*
     * Generate the report only after the
     * candidate clicks View Interview Report.
     */
    if (progress.isComplete) {
      await handleGenerateReport();
      return;
    }

    try {
      const response =
        await generateNextQuestion(interviewId);

      const nextQuestion =
        response.data.question;

      const nextProgress =
        response.data.progress;

      setCurrentQuestion(nextQuestion);
      setProgress(nextProgress);

      setEvaluation(null);
      reset();
      setQuestionStartedAt(Date.now());

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to generate the next question."
      );
    }
  };

  const isBusy =
    isLoadingFirstQuestion ||
    isSubmittingAnswer ||
    isGeneratingNextQuestion ||
    isGeneratingReport;

  if (isLoadingFirstQuestion) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

          <p className="mt-5 text-lg font-medium">
            Loading your interview question...
          </p>

          <p className="mt-2 text-sm text-slate-400">
            The AI is preparing your interview.
          </p>
        </div>
      </main>
    );
  }

  if (
    isFirstQuestionError ||
    !currentQuestion
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-semibold">
            Question unavailable
          </h1>

          <p className="mt-2 text-slate-400">
            The interview question could not be
            loaded.
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/interview/setup")
            }
            className="mt-6 rounded-lg bg-cyan-600 px-5 py-3 font-medium transition hover:bg-cyan-700"
          >
            Return to Interview Setup
          </button>
        </div>
      </main>
    );
  }

  const totalQuestions =
    progress?.totalQuestions;

  const completedQuestions =
    progress?.completedQuestions ?? 0;

  const progressPercentage =
    totalQuestions > 0
      ? Math.min(
          100,
          Math.round(
            (completedQuestions /
              totalQuestions) *
              100
          )
        )
      : 0;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-cyan-400">
              InterviewPilot AI
            </p>

            <h1 className="mt-1 text-2xl font-bold">
              AI Interview Session
            </h1>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300">
            Question{" "}
            {currentQuestion.questionNumber}

            {totalQuestions
              ? ` of ${totalQuestions}`
              : ""}
          </div>
        </header>

        {progress && (
          <section className="mb-6">
            <div className="flex items-center justify-between gap-4 text-sm text-slate-400">
              <span>Interview progress</span>

              <span>
                {completedQuestions} of{" "}
                {totalQuestions} completed
              </span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-cyan-500 transition-all duration-500"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
          <div className="flex flex-wrap gap-3">
            {currentQuestion.topic && (
              <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300">
                {currentQuestion.topic}
              </span>
            )}

            {currentQuestion.difficulty && (
              <span className="rounded-full bg-violet-500/10 px-3 py-1 text-sm font-medium capitalize text-violet-300">
                {currentQuestion.difficulty}
              </span>
            )}
          </div>

          <h2 className="mt-6 text-xl font-semibold leading-relaxed sm:text-2xl">
            {currentQuestion.question}
          </h2>

          {currentQuestion.generationReason && (
            <p className="mt-3 text-sm text-slate-500">
              {currentQuestion.generationReason}
            </p>
          )}

          {currentQuestion.hints?.length >
            0 && (
            <details className="mt-6 rounded-xl border border-slate-700 bg-slate-950/60 p-4">
              <summary className="cursor-pointer font-medium text-slate-200">
                Show hints
              </summary>

              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {currentQuestion.hints.map(
                  (hint, index) => (
                    <li
                      key={`${hint}-${index}`}
                      className="flex gap-2"
                    >
                      <span className="text-cyan-400">
                        •
                      </span>

                      <span>{hint}</span>
                    </li>
                  )
                )}
              </ul>
            </details>
          )}
        </section>

        {!evaluation && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
          >
            <label
              htmlFor="answer"
              className="block text-lg font-semibold"
            >
              Your answer
            </label>

            <p className="mt-1 text-sm text-slate-400">
              Explain your thought process clearly
              and include relevant examples.
            </p>

            <textarea
              id="answer"
              rows={10}
              disabled={isBusy}
              placeholder="Type your answer here..."
              {...register("answer")}
              className="mt-5 w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
            />

            {errors.answer && (
              <p className="mt-2 text-sm text-red-400">
                {errors.answer.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isBusy}
              className="mt-5 w-full rounded-xl bg-cyan-600 px-5 py-3 font-semibold transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmittingAnswer
                ? "Evaluating Answer..."
                : "Submit Answer"}
            </button>
          </form>
        )}

        {evaluation && (
          <section className="mt-6 space-y-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium uppercase tracking-wide text-slate-400">
                    AI evaluation
                  </p>

                  <h2 className="mt-1 text-2xl font-bold">
                    Answer feedback
                  </h2>
                </div>

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-cyan-500 bg-slate-950">
                  <span className="text-xl font-bold">
                    {evaluation.score}
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-semibold text-slate-200">
                  Feedback
                </h3>

                <p className="mt-2 whitespace-pre-line leading-7 text-slate-400">
                  {evaluation.feedback}
                </p>
              </div>

              {evaluation.strengths?.length >
                0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-emerald-400">
                    Strengths
                  </h3>

                  <ul className="mt-3 space-y-2 text-slate-300">
                    {evaluation.strengths.map(
                      (strength, index) => (
                        <li
                          key={`${strength}-${index}`}
                          className="flex gap-2"
                        >
                          <span className="text-emerald-400">
                            ✓
                          </span>

                          <span>{strength}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {evaluation.improvements
                ?.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-amber-400">
                    Areas to improve
                  </h3>

                  <ul className="mt-3 space-y-2 text-slate-300">
                    {evaluation.improvements.map(
                      (
                        improvement,
                        index
                      ) => (
                        <li
                          key={`${improvement}-${index}`}
                          className="flex gap-2"
                        >
                          <span className="text-amber-400">
                            •
                          </span>

                          <span>
                            {improvement}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {evaluation.idealAnswer && (
                <details className="mt-6 rounded-xl border border-slate-700 bg-slate-950/60 p-4">
                  <summary className="cursor-pointer font-medium text-cyan-300">
                    View ideal answer
                  </summary>

                  <p className="mt-4 whitespace-pre-line leading-7 text-slate-400">
                    {evaluation.idealAnswer}
                  </p>
                </details>
              )}
            </div>

            {progress?.isComplete && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
                <p className="font-semibold text-emerald-300">
                  Interview completed
                </p>

                <p className="mt-1 text-sm text-emerald-200/70">
                  Your interview is complete. Review
                  your final feedback, then click{" "}
                  <span className="font-semibold">
                    View Interview Report
                  </span>{" "}
                  to generate your final AI interview
                  report.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleNextAction}
              disabled={isBusy}
              className="w-full rounded-xl bg-cyan-600 px-5 py-3 font-semibold transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isGeneratingNextQuestion
                ? "Generating Next Question..."
                : isGeneratingReport
                  ? "Generating Final AI Interview Report..."
                  : progress?.isComplete
                    ? "View Interview Report"
                    : "Continue to Next Question"}
            </button>
          </section>
        )}
      </div>
    </main>
  );
};

export default InterviewSession;