const Resume = require("../../models/Resume");

const createResume = async (resumeData) => {
  return Resume.create(resumeData);
};

const getResumeById = async (resumeId) => {
  return Resume.findById(resumeId);
};

const updateAIProfile = async (resumeId, aiProfile) => {
  return Resume.findByIdAndUpdate(
    resumeId,
    {
      aiProfile,
      status: "ANALYZED",
    },
    {
      new: true,
      runValidators: true,
    }
  );
};

const updateResumeStatus = async (resumeId, status) => {
  return Resume.findByIdAndUpdate(
    resumeId,
    { status },
    {
      new: true,
      runValidators: true,
    }
  );
};

module.exports = {
  createResume,
  getResumeById,
  updateAIProfile,
  updateResumeStatus,
};