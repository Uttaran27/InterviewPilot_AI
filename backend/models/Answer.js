const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema(
  {
    interview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Interview",
      required: true,
    },

    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true,
      unique: true,
    },

    answer: {
      type: String,
      required: true,
      trim: true,
    },

    score: {
      type: Number,
      min: 0,
      max: 10,
      default: 0,
    },

    feedback: {
      type: String,
      default: "",
    },

    idealAnswer: {
      type: String,
      default: "",
    },

    strengths: {
      type: [String],
      default: [],
    },

    improvements: {
      type: [String],
      default: [],
    },

    // NEW
    followUpNeeded: {
      type: Boolean,
      default: false,
    },

    durationSeconds: {
      type: Number,
      min: 0,
      default: 0,
    },

    answeredAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

answerSchema.index({
  interview: 1,
  createdAt: 1,
});

module.exports = mongoose.model(
  "Answer",
  answerSchema
);