const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: [
        "Hackathon",
        "Workshop",
        "Seminar",
        "Fest"
      ],
      required: true
    },

    description: {
      type: String,
      default: ""
    },

    date: {
      type: Date,
      required: true
    },

    time: {
      type: String,
      required: true
    },

    venue: {
      type: String,
      required: true
    },

    totalSeats: {
      type: Number,
      required: true,
      min: 1
    },

    registeredCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Event",
  eventSchema
);