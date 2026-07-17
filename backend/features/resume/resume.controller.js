const fs = require("fs/promises");
const pdfParse = require("pdf-parse");

const {
  createResume,
  getResumeById,
  updateAIProfile,
  updateResumeStatus,
} = require("./resume.service");

const { analyzeResume } = require("../ai/ai.service");

const { mapResume } = require("../../mappers/resume.mapper");

const {
  normalizeResumeText,
} = require("./resumeNormalizer.service");

const {
  parseResumeSections,
} = require("./resumeSectionParser.service");

exports.uploadResume = async (req, res, next) => {
  try {
    // Validate uploaded file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume PDF is required.",
      });
    }

    // Read uploaded PDF
    const pdfBuffer = await fs.readFile(req.file.path);

    // Extract text from PDF
    const parsed = await pdfParse(pdfBuffer);
    const extractedText = parsed.text || "";

    // Normalize extracted text (ATS-friendly)
    const normalizedText =
      normalizeResumeText(extractedText);

    if (!normalizedText.trim()) {
      return res.status(400).json({
        success: false,
        message: "No readable text found in the uploaded PDF.",
      });
    }

    // Parse ATS sections
    const resumeSections =
      parseResumeSections(normalizedText);

    // Save resume
    const resume = await createResume({
      user: req.user.id,
      originalFileName: req.file.originalname,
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
      // Mark as analyzing
      await updateResumeStatus(
        resume._id,
        "ANALYZING"
      );

      // Analyze using ATS sections + full normalized resume
      const aiProfile = await analyzeResume({
        sections: resumeSections,
        normalizedText,
      });

      // Save AI profile
      updatedResume = await updateAIProfile(
        resume._id,
        aiProfile
      );
    } catch (aiError) {
      console.error("AI Analysis Failed:");
      console.error(
        aiError.response?.data || aiError.message
      );

      // Mark analysis as failed
      await updateResumeStatus(
        resume._id,
        "FAILED"
      );

      updatedResume = await getResumeById(
        resume._id
      );
    }

    return res.status(201).json({
      success: true,
      message:
        updatedResume.status === "ANALYZED"
          ? "Resume uploaded and analyzed successfully."
          : "Resume uploaded successfully. AI analysis could not be completed.",
      data: mapResume(updatedResume),
    });
  } catch (error) {
    // Delete uploaded file if anything failed before saving
    if (req.file) {
      await fs.unlink(req.file.path).catch(() => {});
    }

    next(error);
  }
};