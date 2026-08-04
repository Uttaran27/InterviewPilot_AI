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
      min: 0,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },

    interviewType: {
      type: String,
      enum: [
        "technical",
        "hr",
        "behavioral",
      ],
      default: "technical",
    },

    totalQuestions: {
      type: Number,
      default: 10,
      min: 1,
    },

    completedQuestions: {
      type: Number,
      default: 0,
      min: 0,
    },

    currentQuestionIndex: {
      type: Number,
      default: 0,
      min: 0,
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

    reportStatus: {
      type: String,
      enum: [
        "not_generated",
        "generating",
        "generated",
        "failed",
      ],
      default: "not_generated",
    },

    score: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },

    overallFeedback: {
      type: String,
      default: "",
    },

    recommendation: {
      type: String,
      enum: [
        "",
        "Strong Hire",
        "Hire",
        "Borderline",
        "No Hire",
      ],
      default: "",
    },

    strengthSummary: {
      type: [String],
      default: [],
    },

    improvementSummary: {
      type: [String],
      default: [],
    },

    learningRoadmap: {
      type: [String],
      default: [],
    },

    performanceSummary: {
      type: String,
      default: "",
    },

    topicScores: {
      type: [
        {
          topic: {
            type: String,
            required: true,
            trim: true,
          },

          score: {
            type: Number,
            min: 0,
            max: 10,
            required: true,
          },
        },
      ],
      default: [],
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

module.exports = mongoose.model(
  "Interview",
  interviewSchema
);