const mongoose = require("mongoose");

const Event = require("../models/Event");
const EventRegistration = require(
  "../models/EventRegistration"
);


// CREATE EVENT
const createEvent = async (req, res) => {

  try {

    const {
      title,
      type,
      description,
      date,
      time,
      venue,
      totalSeats
    } = req.body;


    const cleanTitle =
      typeof title === "string"
        ? title.trim()
        : "";


    const cleanType =
      typeof type === "string"
        ? type.trim()
        : "";


    const cleanDescription =
      typeof description === "string"
        ? description.trim()
        : "";


    const cleanTime =
      typeof time === "string"
        ? time.trim()
        : "";


    const cleanVenue =
      typeof venue === "string"
        ? venue.trim()
        : "";


    const seats =
      Number(totalSeats);


    // REQUIRED FIELDS

    if (
      !cleanTitle ||
      !cleanType ||
      !date ||
      !cleanTime ||
      !cleanVenue ||
      totalSeats === undefined ||
      totalSeats === null ||
      totalSeats === ""
    ) {

      return res.status(400).json({
        message:
          "Please fill all required fields."
      });

    }


    // VALID EVENT TYPE

    const allowedTypes = [
      "Hackathon",
      "Workshop",
      "Seminar",
      "Fest"
    ];


    if (
      !allowedTypes.includes(
        cleanType
      )
    ) {

      return res.status(400).json({
        message:
          "Invalid event type."
      });

    }


    // VALID DATE

    const eventDate =
      new Date(date);


    if (
      Number.isNaN(
        eventDate.getTime()
      )
    ) {

      return res.status(400).json({
        message:
          "Please enter a valid event date."
      });

    }


    // VALID SEATS

    if (
      !Number.isInteger(seats) ||
      seats < 1
    ) {

      return res.status(400).json({
        message:
          "Total seats must be a whole number greater than 0."
      });

    }


    const event =
      await Event.create({

        title:
          cleanTitle,

        type:
          cleanType,

        description:
          cleanDescription,

        date:
          eventDate,

        time:
          cleanTime,

        venue:
          cleanVenue,

        totalSeats:
          seats

      });


    return res.status(201).json({

      message:
        "Event created successfully.",

      event

    });

  } catch (error) {

    console.error(
      "Create event error:",
      error
    );


    if (
      error.name ===
      "ValidationError"
    ) {

      const message =
        Object.values(
          error.errors
        )
          .map(
            item =>
              item.message
          )
          .join(" ");


      return res.status(400).json({
        message
      });

    }


    return res.status(500).json({

      message:
        "Failed to create event."

    });

  }

};


// GET ALL EVENTS
const getEvents = async (req, res) => {

  try {

    const events =
      await Event.find()
        .sort({
          date: 1
        });


    return res.status(200).json({

      count:
        events.length,

      events

    });

  } catch (error) {

    console.error(
      "Get events error:",
      error
    );


    return res.status(500).json({

      message:
        "Failed to fetch events."

    });

  }

};


// REGISTER FOR EVENT
const registerForEvent = async (
  req,
  res
) => {

  try {

    const eventId =
      req.params.id;


    const studentId =
      req.user._id;


    // VALIDATE EVENT ID

    if (
      !mongoose.Types.ObjectId.isValid(
        eventId
      )
    ) {

      return res.status(400).json({

        message:
          "Invalid event ID."

      });

    }


    // CHECK DUPLICATE FIRST

    const existingRegistration =
      await EventRegistration.findOne({

        event:
          eventId,

        student:
          studentId

      });


    if (
      existingRegistration
    ) {

      return res.status(409).json({

        message:
          "You are already registered for this event."

      });

    }


    // ATOMICALLY RESERVE A SEAT
    // This prevents overbooking.

    const event =
      await Event.findOneAndUpdate(

        {
          _id:
            eventId,

          $expr: {
            $lt: [
              "$registeredCount",
              "$totalSeats"
            ]
          }

        },

        {
          $inc: {
            registeredCount:
              1
          }
        },

        {
          new:
            true
        }

      );


    if (
      !event
    ) {

      const eventExists =
        await Event.exists({
          _id:
            eventId
        });


      return res.status(
        eventExists
          ? 409
          : 404
      ).json({

        message:
          eventExists
            ? "No seats available."
            : "Event not found."

      });

    }


    try {

      const registration =
        await EventRegistration.create({

          event:
            eventId,

          student:
            studentId

        });


      return res.status(201).json({

        message:
          "Registered successfully.",

        registration,

        event

      });

    } catch (registrationError) {

      // Undo seat increment if registration fails

      await Event.findByIdAndUpdate(
        eventId,
        {
          $inc: {
            registeredCount:
              -1
          }
        }
      );


      if (
        registrationError.code ===
        11000
      ) {

        return res.status(409).json({

          message:
            "You are already registered for this event."

        });

      }


      throw registrationError;

    }

  } catch (error) {

    console.error(
      "Event registration error:",
      error
    );


    return res.status(500).json({

      message:
        "Failed to register for event."

    });

  }

};


// GET LOGGED-IN USER'S REGISTRATIONS
const getStudentRegistrations = async (
  req,
  res
) => {

  try {

    const studentId =
      req.user._id;


    const registrations =
      await EventRegistration
        .find({

          student:
            studentId

        })
        .select(
          "event"
        );


    const eventIds =
      registrations.map(
        registration =>
          registration.event.toString()
      );


    return res.status(200).json({

      count:
        eventIds.length,

      eventIds

    });

  } catch (error) {

    console.error(
      "Get registrations error:",
      error
    );


    return res.status(500).json({

      message:
        "Failed to fetch registrations."

    });

  }

};


module.exports = {

  createEvent,

  getEvents,

  registerForEvent,

  getStudentRegistrations

};