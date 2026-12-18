const express = require("express");
const { body } = require("express-validator");
const {
  getNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice,
} = require("../controllers/noticeController");
const { protect, authorize } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

const noticeValidationRules = [
  body("title").trim().notEmpty().withMessage("Title is required").isLength({ max: 150 }).withMessage("Title cannot exceed 150 characters"),
  body("content").trim().notEmpty().withMessage("Content is required"),
  body("category").optional().isIn(["general", "exam", "event", "placement", "holiday"]).withMessage("Invalid category"),
  body("priority").optional().isIn(["low", "normal", "high"]).withMessage("Invalid priority"),
];

router.get("/", getNotices);
router.get("/:id", getNoticeById);
router.post("/", protect, authorize("admin", "faculty"), noticeValidationRules, validateRequest, createNotice);
router.put("/:id", protect, authorize("admin", "faculty"), updateNotice);
router.delete("/:id", protect, authorize("admin", "faculty"), deleteNotice);

module.exports = router;
