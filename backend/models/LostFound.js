const mongoose = require("mongoose");


const lostFoundSchema = new mongoose.Schema(
  {

    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [
        3,
        "Title must be at least 3 characters"
      ],
      maxlength: [
        100,
        "Title cannot exceed 100 characters"
      ]
    },


    type: {
      type: String,
      required: [true, "Type is required"],
      enum: {
        values: [
          "lost",
          "found"
        ],
        message:
          "Type must be either lost or found"
      },
      lowercase: true,
      trim: true
    },


    description: {
      type: String,
      required: [
        true,
        "Description is required"
      ],
      trim: true,
      minlength: [
        5,
        "Description must be at least 5 characters"
      ],
      maxlength: [
        1000,
        "Description cannot exceed 1000 characters"
      ]
    },


    location: {
      type: String,
      required: [
        true,
        "Location is required"
      ],
      trim: true,
      minlength: [
        2,
        "Location must be at least 2 characters"
      ],
      maxlength: [
        150,
        "Location cannot exceed 150 characters"
      ]
    },


    contact: {
      type: String,
      required: [
        true,
        "Contact information is required"
      ],
      trim: true,
      minlength: [
        3,
        "Contact information must be at least 3 characters"
      ],
      maxlength: [
        100,
        "Contact information cannot exceed 100 characters"
      ]
    },


    status: {
      type: String,
      enum: {
        values: [
          "active",
          "resolved"
        ],
        message:
          "Status must be either active or resolved"
      },
      default: "active"
    },


    owner: {
      type:
        mongoose.Schema.Types.ObjectId,

      ref:
        "User",

      required: [
        true,
        "Owner is required"
      ]
    }

  },

  {
    timestamps: true
  }
);


module.exports =
  mongoose.model(
    "LostFound",
    lostFoundSchema
  );