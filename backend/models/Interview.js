const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
    },

    jobRole: {
      type: String,
      required: true,
      trim: true,
    },

    experience: {
      type: Number,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },

    interviewType: {
      type: String,
      enum: ["Technical", "HR", "Behavioral"],
      default: "Technical",
    },

    totalQuestions: {
      type: Number,
      default: 10,
    },

    completedQuestions: {
      type: Number,
      default: 0,
    },

    currentQuestionIndex: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "in_progress",
        "completed",
        "abandoned",
      ],
      default: "pending",
    },

    score: {
      type: Number,
      default: 0,
    },

    feedback: {
      type: String,
      default: "",
    },

    aiProfileSnapshot: {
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

    startedAt: {
      type: Date,
    },

    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Interview", interviewSchema);