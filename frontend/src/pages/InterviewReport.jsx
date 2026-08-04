import {
  useNavigate,
  useParams,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  useInterviewReport,
} from "../hooks/useInterview";

const InterviewReport = () => {
  const { interviewId } = useParams();
  const navigate = useNavigate();

  const {
    data: reportResponse,
    isPending,
    isError,
    error,
  } = useInterviewReport(interviewId);

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

          <p className="mt-5">
            Loading interview report...
          </p>
        </div>
      </main>
    );
  }

  if (isError) {
    toast.error(
      error?.response?.data?.message ||
        "Unable to load interview report."
    );

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Report unavailable
          </h1>

          <button
            type="button"
            onClick={() =>
              navigate("/dashboard")
            }
            className="mt-6 rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white transition hover:bg-cyan-700"
          >
            Back to Dashboard
          </button>
        </div>
      </main>
    );
  }

  const report = reportResponse?.data;

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() =>
            navigate("/dashboard")
          }
          className="mb-6 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold">
          Interview Report
        </h1>

        <div className="mt-8 rounded-xl bg-slate-900 p-6">
          <h2 className="text-lg text-slate-400">
            Overall Score
          </h2>

          <p className="mt-3 text-5xl font-bold text-cyan-400">
            {report?.score ?? 0}/10
          </p>
        </div>
      </div>
    </main>
  );
};

export default InterviewReport;