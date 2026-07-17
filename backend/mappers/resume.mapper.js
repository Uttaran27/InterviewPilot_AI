exports.mapResume = (resume) => {
  if (!resume) return null;

  return {
    id: resume._id,

    userId: resume.user,

    originalFileName: resume.originalFileName,

    storedFileName: resume.storedFileName,

    status: resume.status,

    fileSize: resume.fileSize,

    mimeType: resume.mimeType,

    aiProfile: resume.aiProfile,

    createdAt: resume.createdAt,

    updatedAt: resume.updatedAt,
  };
};