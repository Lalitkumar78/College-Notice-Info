const express = require("express");
const { body } = require("express-validator");
const {
  getResults,
  getResultById,
  createResult,
  updateResult,
  deleteResult,
} = require("../controllers/resultController");
const { protect, authorize } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

const resultValidationRules = [
  body("student").isMongoId().withMessage("Valid student id is required"),
  body("course").isMongoId().withMessage("Valid course id is required"),
  body("semester").isInt({ min: 1, max: 8 }).withMessage("Semester must be between 1 and 8"),
  body("marksObtained").isFloat({ min: 0, max: 100 }).withMessage("Marks must be between 0 and 100"),
  body("grade").isIn(["A+", "A", "B+", "B", "C+", "C", "D", "F"]).withMessage("Invalid grade"),
];

router.get("/", protect, getResults);
router.get("/:id", protect, getResultById);
router.post("/", protect, authorize("admin", "faculty"), resultValidationRules, validateRequest, createResult);
router.put("/:id", protect, authorize("admin", "faculty"), updateResult);
router.delete("/:id", protect, authorize("admin", "faculty"), deleteResult);

module.exports = router;
