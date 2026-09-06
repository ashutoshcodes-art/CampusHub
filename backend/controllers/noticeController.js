const Notice = require("../models/Notice");


// CREATE NOTICE
const createNotice = async (req, res) => {

  try {

    const {
      title,
      body,
      tag,
      pinned
    } = req.body;


    if (
      !title ||
      !body ||
      !tag
    ) {

      return res.status(400).json({
        message: "Please fill all required fields"
      });

    }


    const notice = await Notice.create({
      title,
      body,
      tag,
      pinned
    });


    res.status(201).json({
      message: "Notice created successfully",
      notice
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to create notice",
      error: error.message
    });

  }

};


// GET ALL NOTICES
const getNotices = async (req, res) => {

  try {

    const notices = await Notice
      .find()
      .sort({
        pinned: -1,
        createdAt: -1
      });


    res.status(200).json({
      count: notices.length,
      notices
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch notices",
      error: error.message
    });

  }

};


module.exports = {
  createNotice,
  getNotices
};