import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { useResumeUpload } from "../hooks/useResume";
import FullScreenLoader from "../components/ui/FullScreenLoader";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ResumeUpload = () => {
  const [selectedFile, setSelectedFile] =
    useState(null);

  const [resumeData, setResumeData] =
    useState(null);

  // const resumeMutation = useResumeUpload();

  // const {
  //   mutateAsync: uploadResume,
  //   isPending,
  // } = useResumeUpload();

  // const {
  //   mutateAsync: uploadResume,
  //   isPending,
  //   status,
  // } = useResumeUpload();

   const {
    mutateAsync: uploadResume,
    isPending,
    status,
    isSuccess,
    isError,
  } = useResumeUpload();

  console.log({
  status,
  isPending,
  isSuccess,
  isError,
});

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (file.type !== "application/pdf") {
      toast.error("Please select a PDF file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error(
        "The resume must be smaller than 5 MB."
      );
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    setResumeData(null);
  };

  const handleUpload = async () => {
    console.log("Upload button clicked");
    if (!selectedFile) {
      toast.error(
        "Please select a resume first."
      );
      return;
    }

    try {
      const response = await uploadResume(
        selectedFile
      );

      const uploadedResume = response.data;

      if (
        !uploadedResume?.id ||
        !uploadedResume?.aiProfile
      ) {
        throw new Error(
          "The backend returned an invalid resume response."
        );
      }

      setResumeData(uploadedResume);

      localStorage.setItem(
        "interviewPilotResume",
        JSON.stringify(uploadedResume)
      );

      toast.success(
        response.message ||
          "Resume uploaded successfully."
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to upload the resume."
      );
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setResumeData(null);

    localStorage.removeItem(
      "interviewPilotResume"
    );
  };

  return (
    <section className="realtive space-y-8">
      {isPending && (
        <FullScreenLoader
        title="Analysing Resume"
        message="Uploading your resume and preparing your AI interview profile..."
        />
)}
      <div>
        <p className="text-sm font-medium text-cyan-400">
          Resume analysis
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white">
          Upload your resume
        </h1>

        <p className="mt-2 text-slate-400">
          Upload a PDF resume to generate your
          interview profile.
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="rounded-xl border-2 border-dashed border-slate-700 p-8 text-center">
          <input
            id="resume"
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            disabled={isPending}
            className="hidden"
          />

          <label
            htmlFor="resume"
            className="inline-flex cursor-pointer rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white transition hover:bg-cyan-700"
          >
            Choose PDF resume
          </label>

          <p className="mt-4 text-sm text-slate-400">
            PDF only, maximum size 5 MB
          </p>
        </div>

        {selectedFile && (
          <div className="mt-6 flex flex-col gap-4 rounded-lg border border-slate-800 bg-slate-950 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-white">
                {selectedFile.name}
              </p>

              <p className="mt-1 text-sm text-slate-400">
                {(
                  selectedFile.size /
                  1024
                ).toFixed(2)}{" "}
                KB
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleRemoveFile}
                disabled={isPending}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-red-500 hover:text-red-400 disabled:opacity-50"
              >
                Remove
              </button>

              <button
                type="button"
                onClick={handleUpload}
                disabled={isPending}
                className="rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPending
                  ? "Uploading and analyzing..."
                  : "Upload resume"}
              </button>
            </div>
          </div>
        )}
      </div>

      {resumeData && (
        <ResumeAnalysis
          resume={resumeData}
        />
      )}
    </section>
  );
};

const ResumeAnalysis = ({ resume }) => {
  const profile = resume.aiProfile;

  return (
    <section className="space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-400">
            Analysis complete
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white">
            {profile.candidateName}
          </h2>

          <p className="mt-2 text-slate-400">
            {resume.originalFileName}
          </p>
        </div>

        <span className="w-fit rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-400">
          {resume.status}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ProfileItem
          label="Recommended role"
          value={profile.recommendedRole}
        />

        <ProfileItem
          label="Experience"
          value={`${profile.experience} years`}
        />

        <ProfileItem
          label="Seniority"
          value={profile.seniority}
        />
      </div>

      <ProfileList
        title="Alternate roles"
        items={profile.alternateRoles}
      />

      <ProfileList
        title="Skills"
        items={profile.skills}
      />

      <ProfileList
        title="Technology stack"
        items={profile.techStack}
      />

      <ProfileList
        title="Projects"
        items={profile.projects}
      />

      <ProfileList
        title="Strengths"
        items={profile.strengths}
      />

      <ProfileList
        title="Areas to improve"
        items={profile.weakAreas}
      />

      <ProfileList
        title="Interview focus"
        items={profile.interviewFocus}
      />

      <div className="flex justify-end pt-2">
        <Link
          to="/interview/setup"
          state={{
            resumeId: resume.id,
          }}
          className="rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white transition hover:bg-cyan-700"
        >
          Continue to interview setup
        </Link>
      </div>
    </section>
  );
};

const ProfileItem = ({ label, value }) => {
  return (
    <article className="rounded-lg border border-slate-800 bg-slate-950 p-4">
      <p className="text-sm text-slate-400">
        {label}
      </p>

      <p className="mt-2 font-semibold text-white">
        {value || "Not available"}
      </p>
    </article>
  );
};

const ProfileList = ({
  title,
  items = [],
}) => {
  if (!items.length) {
    return null;
  }

  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-sm text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ResumeUpload;