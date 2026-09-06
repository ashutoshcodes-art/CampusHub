const express = require("express");

const {
  createEvent,
  getEvents,
  registerForEvent,
  getStudentRegistrations
} = require(
  "../controllers/eventController"
);

const {
  protect,
  adminOnly
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();


// GET ALL EVENTS
// Public for logged-in app users,
// or keep public if you want events visible before login.

router.get(
  "/",
  getEvents
);


// GET LOGGED-IN USER'S REGISTRATIONS

router.get(
  "/registrations/me",
  protect,
  getStudentRegistrations
);


// REGISTER FOR EVENT

router.post(
  "/:id/register",
  protect,
  registerForEvent
);


// CREATE EVENT
// Admin only

router.post(
  "/",
  protect,
  adminOnly,
  createEvent
);


module.exports = router;