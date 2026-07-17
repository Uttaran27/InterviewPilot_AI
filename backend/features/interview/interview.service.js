const Interview = require("../../models/Interview");
const Resume = require("../../models/Resume");

const createInterview = async (userId, interviewData) => {
  const {
    resumeId,
    difficulty,
    interviewType,
    totalQuestions,
  } = interviewData;

  // Find the resume
  const resume = await Resume.findOne({
    _id: resumeId,
    user: userId,
  });

  if (!resume) {
    throw new Error("Resume not found.");
  }

  if (resume.status !== "ANALYZED") {
    throw new Error(
      "Resume analysis is not completed yet."
    );
  }

  const interview = await Interview.create({
    user: userId,

    resume: resume._id,

    jobRole:
      resume.aiProfile.recommendedRole,

    experience:
      resume.aiProfile.experience,

    difficulty,

    interviewType,

    totalQuestions,

    status: "pending",

    aiProfileSnapshot: resume.aiProfile,
  });

  return interview;
};

module.exports = {
  createInterview,
};