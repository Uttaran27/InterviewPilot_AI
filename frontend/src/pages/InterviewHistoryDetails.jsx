import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { useInterviewHistoryById } from "../hooks/useInterview";

const InterviewHistoryDetails = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();

  const {
    data,
    isPending,
    isError,
  } = useInterviewHistoryById(interviewId);

  if (isPending) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Unable to load interview history.</div>;
  }

  const interview = data.data.interview;
  const questions = data.data.questions;

  return (
    <main className="min-h-screen bg-slate-950 px-8 py-8 text-white">
      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => navigate("/dashboard")}
          className="mb-6 rounded-lg bg-slate-800 px-4 py-2"
        >
          ← Dashboard
        </button>

        <h1 className="text-3xl font-bold">
          Interview History
        </h1>

        <div className="mt-6 rounded-xl bg-slate-900 p-6">
          <p>Role: {interview.jobRole}</p>
          <p>Score: {interview.score}/10</p>
          <p>Recommendation: {interview.recommendation}</p>
        </div>

        {questions.map((question) => (
          <div
            key={question.id}
            className="mt-8 rounded-xl bg-slate-900 p-6"
          >
            <h2 className="text-lg font-bold text-cyan-400">
              Question {question.questionNumber}
            </h2>

            <p className="mt-4">
              {question.question}
            </p>

            <hr className="my-5 border-slate-700" />

            <h3 className="font-semibold">
              Your Answer
            </h3>

            <p className="mt-2 text-slate-300">
              {question.answer?.answer}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">

              <div className="rounded-lg bg-slate-800 p-4">
                <h4 className="font-semibold">
                  Score
                </h4>

                <p className="mt-2 text-3xl text-cyan-400">
                  {question.answer?.score}/10
                </p>
              </div>

              <div className="rounded-lg bg-slate-800 p-4">
                <h4 className="font-semibold">
                  AI Feedback
                </h4>

                <p className="mt-2">
                  {question.answer?.feedback}
                </p>
              </div>

            </div>

            <div className="mt-6 rounded-lg bg-slate-800 p-4">
              <h4 className="font-semibold">
                Ideal Answer
              </h4>

              <p className="mt-2">
                {question.answer?.idealAnswer}
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">

              <div className="rounded-lg border border-green-700 bg-green-900/20 p-4">
                <h4 className="font-semibold text-green-400">
                  Strengths
                </h4>

                <ul className="mt-2 list-disc pl-5">
                  {question.answer?.strengths?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-yellow-700 bg-yellow-900/20 p-4">
                <h4 className="font-semibold text-yellow-400">
                  Improvements
                </h4>

                <ul className="mt-2 list-disc pl-5">
                  {question.answer?.improvements?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

            </div>

          </div>
        ))}
      </div>
    </main>
  );
};

export default InterviewHistoryDetails;