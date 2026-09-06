const express = require("express");

const {
  createIssue,
  getIssues,
  updateIssueStatus
} = require("../controllers/issueController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");


const router = express.Router();


// GET ISSUES
// LOGGED-IN USERS ONLY

router.get(
  "/",
  protect,
  getIssues
);


// CREATE ISSUE
// LOGGED-IN USERS ONLY

router.post(
  "/",
  protect,
  createIssue
);


// UPDATE ISSUE STATUS
// ADMIN ONLY

router.patch(
  "/:id/status",
  protect,
  adminOnly,
  updateIssueStatus
);


module.exports = router;