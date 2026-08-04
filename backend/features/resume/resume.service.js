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

const getLatestResumeByUser = async (
  userId
) => {
  return Resume.findOne({
    user: userId,
  }).sort({
    createdAt: -1,
  });
};

const getUserResumes = async (
  userId
) => {
  return Resume.find({
    user: userId,
  }).sort({
    createdAt: -1,
  });
};

module.exports = {
  createResume,
  getResumeById,
  updateAIProfile,
  updateResumeStatus,
  getLatestResumeByUser,
  getUserResumes,
};