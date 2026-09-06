const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    body: {
      type: String,
      required: true
    },

    tag: {
      type: String,
      enum: [
        "Exams",
        "Holiday",
        "Academic",
        "Facility"
      ],
      required: true
    },

    pinned: {
      type: Boolean,
      default: false
    },

    likes: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Notice",
  noticeSchema
);