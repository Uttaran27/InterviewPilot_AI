const fs = require("fs/promises");
const pdfParse = require("pdf-parse");

const {
  createResume,
  getResumeById,
  updateAIProfile,
  updateResumeStatus,
  getLatestResumeByUser,
  getUserResumes,
} = require("./resume.service");

const {
  analyzeResume,
} = require("../ai/ai.service");

const {
  mapResume,
} = require("../../mappers/resume.mapper");

const {
  normalizeResumeText,
} = require("./resumeNormalizer.service");

const {
  parseResumeSections,
} = require("./resumeSectionParser.service");

/**
 * Get the authenticated user's latest resume.
 */
const getLatestResume = async (
  req,
  res,
  next
) => {
  try {
    const resume =
      await getLatestResumeByUser(
        req.user._id
      );

    return res.status(200).json({
      success: true,
      message: resume
        ? "Latest resume retrieved successfully."
        : "No uploaded resume was found.",
      data: {
        resume: resume
          ? mapResume(resume)
          : null,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all resumes uploaded by the authenticated user.
 */
const getResumeHistory = async (
  req,
  res,
  next
) => {
  try {
    const resumes =
      await getUserResumes(
        req.user._id
      );

    return res.status(200).json({
      success: true,
      message:
        "Resume history retrieved successfully.",
      data: {
        resumes: resumes.map((resume) =>
          mapResume(resume)
        ),
        count: resumes.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Upload and analyse a resume.
 */
const uploadResume = async (
  req,
  res,
  next
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume PDF is required.",
      });
    }

    const pdfBuffer = await fs.readFile(
      req.file.path
    );

    const parsed = await pdfParse(
      pdfBuffer
    );

    const extractedText =
      parsed.text || "";

    const normalizedText =
      normalizeResumeText(extractedText);

    if (!normalizedText.trim()) {
      await fs
        .unlink(req.file.path)
        .catch(() => {});

      return res.status(400).json({
        success: false,
        message:
          "No readable text found in the uploaded PDF.",
      });
    }

    const resumeSections =
      parseResumeSections(normalizedText);

    const resume = await createResume({
      user: req.user._id,
      originalFileName:
        req.file.originalname,
      storedFileName: req.file.filename,
      filePath: req.file.path,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      extractedText: normalizedText,
      parsedSections: resumeSections,
      status: "UPLOADED",
    });

    let updatedResume = resume;

    try {
      await updateResumeStatus(
        resume._id,
        "ANALYZING"
      );

      const aiProfile =
        await analyzeResume({
          sections: resumeSections,
          normalizedText,
        });

      updatedResume =
        await updateAIProfile(
          resume._id,
          aiProfile
        );
    } catch (aiError) {
      console.error(
        "AI Analysis Failed:",
        aiError.response?.data ||
          aiError.message
      );

      await updateResumeStatus(
        resume._id,
        "FAILED"
      );

      updatedResume =
        await getResumeById(
          resume._id
        );
    }

    return res.status(201).json({
      success: true,
      message:
        updatedResume.status ===
        "ANALYZED"
          ? "Resume uploaded and analyzed successfully."
          : "Resume uploaded successfully. AI analysis could not be completed.",
      data: mapResume(updatedResume),
    });
  } catch (error) {
    if (req.file) {
      await fs
        .unlink(req.file.path)
        .catch(() => {});
    }

    next(error);
  }
};

module.exports = {
  uploadResume,
  getLatestResume,
  getResumeHistory,
};