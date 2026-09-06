const express = require("express");

const {
  createLostFoundItem,
  getLostFoundItems
} = require("../controllers/lostFoundController");

const {
  protect
} = require("../middleware/authMiddleware");


const router = express.Router();


// GET ALL LOST & FOUND ITEMS

router.get(
  "/",
  getLostFoundItems
);


// CREATE LOST OR FOUND ITEM

router.post(
  "/",
  protect,
  createLostFoundItem
);


module.exports = router;