const mongoose = require("mongoose");

const aiProfileSchema = new mongoose.Schema(
  {
    candidateName: {
      type: String,
      default: "",
    },

    recommendedRole: {
      type: String,
      default: "",
    },

    alternateRoles: {
      type: [String],
      default: [],
    },

    experience: {
      type: Number,
      default: 0,
    },

    seniority: {
      type: String,
      default: "",
    },

    skills: {
      type: [String],
      default: [],
    },

    techStack: {
      type: [String],
      default: [],
    },

    projects: {
      type: [String],
      default: [],
    },

    strengths: {
      type: [String],
      default: [],
    },

    weakAreas: {
      type: [String],
      default: [],
    },

    interviewFocus: {
      type: [String],
      default: [],
    },
  },
  {
    _id: false,
  }
);

const parsedSectionsSchema = new mongoose.Schema(
  {
    summary: {
      type: String,
      default: "",
    },

    skills: {
      type: String,
      default: "",
    },

    experience: {
      type: String,
      default: "",
    },

    projects: {
      type: String,
      default: "",
    },

    education: {
      type: String,
      default: "",
    },

    certifications: {
      type: String,
      default: "",
    },
  },
  {
    _id: false,
  }
);

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    originalFileName: {
      type: String,
      required: true,
    },

    storedFileName: {
      type: String,
      required: true,
    },

    filePath: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    extractedText: {
      type: String,
      default: "",
    },

    parsedSections: {
      type: parsedSectionsSchema,
      default: () => ({}),
    },

    status: {
      type: String,
      enum: [
        "UPLOADED",
        "ANALYZING",
        "ANALYZED",
        "FAILED",
      ],
      default: "UPLOADED",
    },

    aiProfile: {
      type: aiProfileSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Resume", resumeSchema);