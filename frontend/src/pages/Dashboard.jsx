import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
  useInterviewHistory,
} from "../hooks/useInterview";

import {
  useLatestResume,
} from "../hooks/useResume";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const {
    data: resumeResponse,
    isPending: isLoadingResume,
    isError: isResumeError,
  } = useLatestResume();

  const {
    data: historyResponse,
    isPending: isLoadingHistory,
    isError: isHistoryError,
  } = useInterviewHistory();

  const resume =
    resumeResponse?.data?.resume || null;

  const interviews =
    historyResponse?.data?.interviews || [];

  return (
    <section>
      <div className="mb-8">
        <p className="text-sm font-medium text-cyan-400">
          Dashboard
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white">
          Welcome back,{" "}
          {user?.name || "Candidate"}
        </h1>

        <p className="mt-2 text-slate-400">
          Upload your resume and practice
          AI-powered interviews.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Resume status
          </p>

          {isLoadingResume && (
            <>
              <h2 className="mt-3 text-xl font-semibold text-white">
                Loading resume...
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Checking your previously uploaded
                resume.
              </p>
            </>
          )}

          {isResumeError && (
            <>
              <h2 className="mt-3 text-xl font-semibold text-red-400">
                Resume unavailable
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Your saved resume could not be
                loaded.
              </p>
            </>
          )}

          {!isLoadingResume &&
            !isResumeError &&
            resume && (
              <>
                <h2 className="mt-3 break-words text-xl font-semibold text-white">
                  {resume.originalFileName}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Your latest resume is stored and
                  ready to use.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    {resume.status}
                  </span>

                  {resume.aiProfile
                    ?.recommendedRole && (
                    <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                      {
                        resume.aiProfile
                          .recommendedRole
                      }
                    </span>
                  )}
                </div>
              </>
            )}

          {!isLoadingResume &&
            !isResumeError &&
            !resume && (
              <>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  No resume uploaded
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Upload and analyse a resume before
                  starting an interview.
                </p>
              </>
            )}

          <Link
            to="/resume"
            className="mt-6 inline-flex rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700"
          >
            {resume
              ? "Manage resume"
              : "Upload resume"}
          </Link>
        </article>

        <article className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Interview practice
          </p>

          <h2 className="mt-3 text-xl font-semibold text-white">
            Start a new session
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Choose the type, difficulty and number
            of questions.
          </p>

          {resume ? (
            <Link
              to="/interview/setup"
              className="mt-6 inline-flex rounded-lg border border-cyan-500 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
            >
              Configure interview
            </Link>
          ) : (
            <Link
              to="/resume"
              className="mt-6 inline-flex rounded-lg border border-amber-500 px-4 py-2 text-sm font-semibold text-amber-300 transition hover:bg-amber-500/10"
            >
              Upload resume first
            </Link>
          )}
        </article>

        <article className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Previous interviews
          </p>

          {isLoadingHistory && (
            <>
              <h2 className="mt-3 text-xl font-semibold text-white">
                Loading history...
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Retrieving your completed
                interviews.
              </p>
            </>
          )}

          {isHistoryError && (
            <>
              <h2 className="mt-3 text-xl font-semibold text-red-400">
                History unavailable
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Your previous interviews could not
                be loaded.
              </p>
            </>
          )}

          {!isLoadingHistory &&
            !isHistoryError && (
              <>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  {interviews.length > 0
                    ? `${interviews.length} completed ${
                        interviews.length === 1
                          ? "interview"
                          : "interviews"
                      }`
                    : "No interviews yet"}
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  {interviews.length > 0
                    ? "Review your saved reports and question history."
                    : "Your completed interview reports will appear here."}
                </p>
              </>
            )}
        </article>
      </div>

      <section className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-400">
              Performance history
            </p>

            <h2 className="mt-1 text-2xl font-bold text-white">
              Interview Reports
            </h2>
          </div>

          {!isLoadingHistory &&
            interviews.length > 0 && (
              <span className="text-sm text-slate-400">
                {interviews.length} saved{" "}
                {interviews.length === 1
                  ? "report"
                  : "reports"}
              </span>
            )}
        </div>

        {isLoadingHistory && (
          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-slate-400">
              Loading interview reports...
            </p>
          </div>
        )}

        {isHistoryError && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-6">
            <p className="text-red-300">
              Unable to load your interview
              history.
            </p>
          </div>
        )}

        {!isLoadingHistory &&
          !isHistoryError &&
          interviews.length === 0 && (
            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-lg font-semibold text-white">
                No saved reports
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Complete an interview and generate
                its final report to see it here.
              </p>

              <Link
                to={
                  resume
                    ? "/interview/setup"
                    : "/resume"
                }
                className="mt-5 inline-flex rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700"
              >
                {resume
                  ? "Start an interview"
                  : "Upload resume"}
              </Link>
            </div>
          )}

        {!isLoadingHistory &&
          !isHistoryError &&
          interviews.length > 0 && (
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {interviews.map(
                (interview) => (
                  <article
                    key={interview._id}
                    className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {interview.jobRole}
                        </h3>

                        <p className="mt-1 text-sm capitalize text-slate-400">
                          {
                            interview.interviewType
                          }{" "}
                          ·{" "}
                          {
                            interview.difficulty
                          }
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-2xl font-bold text-cyan-400">
                          {interview.score}/10
                        </p>

                        <p className="text-xs text-slate-500">
                          Score
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 text-sm text-slate-400">
                      <p>
                        Questions:{" "}
                        <span className="text-slate-200">
                          {
                            interview.completedQuestions
                          }
                          /
                          {
                            interview.totalQuestions
                          }
                        </span>
                      </p>

                      <p>
                        Recommendation:{" "}
                        <span className="text-slate-200">
                          {interview.recommendation ||
                            "Not available"}
                        </span>
                      </p>

                      <p>
                        Completed:{" "}
                        <span className="text-slate-200">
                          {interview.completedAt
                            ? new Date(
                                interview.completedAt
                              ).toLocaleDateString()
                            : "Not available"}
                        </span>
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/report/${interview._id}`
                          )
                        }
                        className="flex-1 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700"
                      >
                        View Report
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/interview-history/${interview._id}`
                          )
                        }
                        className="flex-1 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
                      >
                        View Q&amp;A
                      </button>
                    </div>
                  </article>
                )
              )}
            </div>
          )}
      </section>
    </section>
  );
};

export default Dashboard;