import {
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { interviewSchema } from "../validations/interview.schema";
import { useCreateInterview } from "../hooks/useInterview";

const InterviewSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const resumeId = location.state?.resumeId;

  const {
    mutateAsync: createInterview,
    isPending,
  } = useCreateInterview();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(interviewSchema),
    defaultValues: {
      difficulty: "medium",
      interviewType: "technical",
      totalQuestions: 5,
    },
  });

  const onSubmit = async (values) => {
    if (!resumeId) {
      toast.error(
        "Resume information is missing."
      );
      return;
    }

    try {
      const response =
        await createInterview({
          resumeId,
          ...values,
        });

      toast.success(
        response.message ||
          "Interview created successfully."
      );

      navigate(
        `/interview/${response.data._id}`
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create interview."
      );
    }
  };

  return (
    <section className="mx-auto max-w-xl rounded-xl border border-slate-800 bg-slate-900 p-8">
      <h1 className="text-3xl font-bold text-white">
        Interview Setup
      </h1>

      <p className="mt-2 text-slate-400">
        Configure your AI interview.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-6"
      >
        {/* Difficulty */}
        <div>
          <label
            htmlFor="difficulty"
            className="block text-sm font-medium text-white"
          >
            Difficulty
          </label>

          <select
            id="difficulty"
            disabled={isPending}
            {...register("difficulty")}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white focus:border-cyan-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="easy">
              Easy
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="hard">
              Hard
            </option>
          </select>

          {errors.difficulty && (
            <p className="mt-1 text-sm text-red-400">
              {errors.difficulty.message}
            </p>
          )}
        </div>

        {/* Interview Type */}
        <div>
          <label
            htmlFor="interviewType"
            className="block text-sm font-medium text-white"
          >
            Interview Type
          </label>

          <select
            id="interviewType"
            disabled={isPending}
            {...register("interviewType")}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white focus:border-cyan-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="technical">
              Technical
            </option>

            <option value="hr">
              HR
            </option>

            <option value="behavioral">
              Behavioral
            </option>
          </select>

          {errors.interviewType && (
            <p className="mt-1 text-sm text-red-400">
              {
                errors.interviewType
                  .message
              }
            </p>
          )}
        </div>

        {/* Number of Questions */}
        <div>
          <label
            htmlFor="totalQuestions"
            className="block text-sm font-medium text-white"
          >
            Number of Questions
          </label>

          <select
            id="totalQuestions"
            disabled={isPending}
            {...register(
              "totalQuestions",
              {
                valueAsNumber: true,
              }
            )}
            className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white focus:border-cyan-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value={5}>
              5 Questions
            </option>

            <option value={10}>
              10 Questions
            </option>
          </select>

          <p className="mt-2 text-sm text-slate-500">
            Choose a shorter 5-question
            interview or a more detailed
            10-question interview.
          </p>

          {errors.totalQuestions && (
            <p className="mt-1 text-sm text-red-400">
              {
                errors.totalQuestions
                  .message
              }
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-cyan-600 py-3 font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending
            ? "Creating Interview..."
            : "Start Interview"}
        </button>
      </form>
    </section>
  );
};

export default InterviewSetup;