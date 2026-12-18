const express = require("express");
const { body } = require("express-validator");
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");
const { protect, authorize } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

const courseValidationRules = [
  body("courseCode").trim().notEmpty().withMessage("Course code is required"),
  body("title").trim().notEmpty().withMessage("Course title is required"),
  body("department").trim().notEmpty().withMessage("Department is required"),
  body("semester").isInt({ min: 1, max: 8 }).withMessage("Semester must be between 1 and 8"),
  body("credits").isInt({ min: 1, max: 10 }).withMessage("Credits must be between 1 and 10"),
];

router.get("/", getCourses);
router.get("/:id", getCourseById);
router.post("/", protect, authorize("admin"), courseValidationRules, validateRequest, createCourse);
router.put("/:id", protect, authorize("admin"), updateCourse);
router.delete("/:id", protect, authorize("admin"), deleteCourse);

module.exports = router;
