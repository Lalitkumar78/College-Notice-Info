const express = require("express");
const { body } = require("express-validator");
const { getUsers, getUserById, createUser, updateUser, deleteUser } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

const userValidationRules = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Please provide a valid email").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("role").optional().isIn(["student", "faculty", "admin"]).withMessage("Invalid role"),
];

router.use(protect, authorize("admin")); // every route below requires an admin

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", userValidationRules, validateRequest, createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
