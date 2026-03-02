const express = require("express");
const router = express.Router();
const { getMenuItems, createMenuItem } = require("../controller/menuController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getMenuItems);
router.post("/", protect, createMenuItem);

module.exports = router;