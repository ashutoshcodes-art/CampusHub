const mongoose = require("mongoose");

const eventRegistrationSchema =
  new mongoose.Schema(
    {
      event: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "Event",

        required: [
          true,
          "Event is required"
        ]
      },

      student: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "User",

        required: [
          true,
          "Student is required"
        ]
      }
    },
    {
      timestamps:
        true
    }
  );


// Prevent one student from registering
// for the same event more than once

eventRegistrationSchema.index(
  {
    event: 1,
    student: 1
  },
  {
    unique: true
  }
);


module.exports =
  mongoose.model(
    "EventRegistration",
    eventRegistrationSchema
  );