const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
  submitInquiry,
  getInquiries,
  updateInquiryStatus,
} = require("../controllers/inquiryController");

router.post("/", submitInquiry);
router.get("/", protect, getInquiries);
router.patch("/:id", protect, updateInquiryStatus);

module.exports = router;
