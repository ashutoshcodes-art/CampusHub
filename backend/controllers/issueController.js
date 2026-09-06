const mongoose = require("mongoose");

const Issue = require("../models/Issue");


// CREATE ISSUE

const createIssue = async (req, res) => {

  try {

    const {
      title,
      description,
      category,
      location,
      priority
    } = req.body;


    // CHECK AUTHENTICATED USER

    if (!req.user?._id) {

      return res.status(401).json({
        message: "Authentication required."
      });

    }


    // CLEAN INPUT VALUES

    const cleanTitle =
      typeof title === "string"
        ? title.trim()
        : "";


    const cleanDescription =
      typeof description === "string"
        ? description.trim()
        : "";


    const cleanCategory =
      typeof category === "string"
        ? category.trim()
        : "";


    const cleanLocation =
      typeof location === "string"
        ? location.trim()
        : "";


    const cleanPriority =
      typeof priority === "string"
        ? priority.trim()
        : "";


    // REQUIRED FIELD VALIDATION

    if (
      !cleanTitle ||
      !cleanDescription ||
      !cleanCategory ||
      !cleanLocation
    ) {

      return res.status(400).json({
        message: "Please fill all required fields."
      });

    }


    // TITLE VALIDATION

    if (
      cleanTitle.length < 3 ||
      cleanTitle.length > 150
    ) {

      return res.status(400).json({
        message:
          "Issue title must be between 3 and 150 characters."
      });

    }


    // DESCRIPTION VALIDATION

    if (
      cleanDescription.length < 10 ||
      cleanDescription.length > 2000
    ) {

      return res.status(400).json({
        message:
          "Description must be between 10 and 2000 characters."
      });

    }


    // CATEGORY VALIDATION

    if (
      cleanCategory.length < 2 ||
      cleanCategory.length > 100
    ) {

      return res.status(400).json({
        message:
          "Category must be between 2 and 100 characters."
      });

    }


    // LOCATION VALIDATION

    if (
      cleanLocation.length < 2 ||
      cleanLocation.length > 200
    ) {

      return res.status(400).json({
        message:
          "Location must be between 2 and 200 characters."
      });

    }


    // PRIORITY VALIDATION

    const allowedPriorities = [
      "Low",
      "Medium",
      "High"
    ];


    if (
      cleanPriority &&
      !allowedPriorities.includes(
        cleanPriority
      )
    ) {

      return res.status(400).json({
        message:
          "Priority must be Low, Medium, or High."
      });

    }


    // CREATE ISSUE

    const issue =
      await Issue.create({

        title:
          cleanTitle,

        description:
          cleanDescription,

        category:
          cleanCategory,

        location:
          cleanLocation,

        priority:
          cleanPriority || "Medium",

        reporter:
          req.user._id

      });


    return res.status(201).json({

      message:
        "Issue reported successfully.",

      issue

    });

  } catch (error) {

    console.error(
      "Create issue error:",
      error
    );


    return res.status(500).json({
      message:
        "Failed to create issue."
    });

  }

};


// GET ALL ISSUES

const getIssues = async (req, res) => {

  try {

    const issues =
      await Issue.find()

        .populate(
          "reporter",
          "name email department year"
        )

        .sort({
          createdAt: -1
        });


    return res.status(200).json({

      count:
        issues.length,

      issues

    });

  } catch (error) {

    console.error(
      "Get issues error:",
      error
    );


    return res.status(500).json({
      message:
        "Failed to fetch issues."
    });

  }

};


// UPDATE ISSUE STATUS

const updateIssueStatus = async (
  req,
  res
) => {

  try {

    const {
      status
    } = req.body;


    // VALIDATE MONGODB ID

    if (
      !mongoose.Types.ObjectId.isValid(
        req.params.id
      )
    ) {

      return res.status(400).json({
        message:
          "Invalid issue ID."
      });

    }


    // VALIDATE STATUS

    const allowedStatuses = [
      "Pending",
      "In Progress",
      "Resolved"
    ];


    if (
      !allowedStatuses.includes(
        status
      )
    ) {

      return res.status(400).json({
        message:
          "Status must be Pending, In Progress, or Resolved."
      });

    }


    const updateData = {

      status

    };


    // SET RESOLUTION TIME

    if (
      status === "Resolved"
    ) {

      updateData.resolvedAt =
        new Date();

    }


    // CLEAR RESOLUTION TIME IF REOPENED

    if (
      status === "Pending" ||
      status === "In Progress"
    ) {

      updateData.resolvedAt =
        null;

    }


    const issue =
      await Issue.findByIdAndUpdate(

        req.params.id,

        updateData,

        {
          new: true,
          runValidators: true
        }

      );


    if (!issue) {

      return res.status(404).json({
        message:
          "Issue not found."
      });

    }


    return res.status(200).json({

      message:
        "Issue status updated successfully.",

      issue

    });

  } catch (error) {

    console.error(
      "Update issue status error:",
      error
    );


    return res.status(500).json({
      message:
        "Failed to update issue status."
    });

  }

};


module.exports = {

  createIssue,
  getIssues,
  updateIssueStatus

};