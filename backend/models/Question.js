const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    interview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Interview",
      required: true,
    },

    questionNumber: {
      type: Number,
      required: true,
      min: 1,
    },

    question: {
      type: String,
      required: true,
      trim: true,
    },

    topic: {
      type: String,
      default: "General",
      trim: true,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },

    expectedAnswer: {
      type: String,
      default: "",
      trim: true,
    },

    hints: {
      type: [String],
      default: [],
    },

    generationReason: {
      type: String,
      default: "",
      trim: true,
    },

    isAnswered: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

questionSchema.index(
  {
    interview: 1,
    questionNumber: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "Question",
  questionSchema
);