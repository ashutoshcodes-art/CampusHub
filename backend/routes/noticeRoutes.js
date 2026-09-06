const express = require("express");

const {
  createNotice,
  getNotices
} = require(
  "../controllers/noticeController"
);

const router = express.Router();


router
  .route("/")
  .post(createNotice)
  .get(getNotices);


module.exports = router;