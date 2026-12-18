const Result = require("../models/Result");

/**
 * @route   GET /api/results
 * @access  Private
 * Students only see their own results. Admin/faculty can see all,
 * and can filter by ?student=<id> or ?semester=<n>.
 */
const getResults = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.user.role === "student") {
      filter.student = req.user._id; // students may only view their own results
    } else if (req.query.student) {
      filter.student = req.query.student;
    }
    if (req.query.semester) filter.semester = Number(req.query.semester);

    const [results, total] = await Promise.all([
      Result.find(filter)
        .populate("student", "name email rollNumber")
        .populate("course", "courseCode title credits")
        .sort("-createdAt")
        .skip(skip)
        .limit(limit),
      Result.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: results.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};

const getResultById = async (req, res, next) => {
  try {
    const result = await Result.findById(req.params.id)
      .populate("student", "name email rollNumber")
      .populate("course", "courseCode title credits");

    if (!result) {
      return res.status(404).json({ success: false, message: "Result not found" });
    }

    // Students can only view their own individual result record
    if (req.user.role === "student" && result.student._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "You are not authorized to view this result" });
    }

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/results
 * @access  Private (admin, faculty)
 */
const createResult = async (req, res, next) => {
  try {
    const result = await Result.create({ ...req.body, uploadedBy: req.user._id });
    res.status(201).json({ success: true, message: "Result uploaded successfully", data: result });
  } catch (error) {
    next(error);
  }
};

const updateResult = async (req, res, next) => {
  try {
    const result = await Result.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!result) {
      return res.status(404).json({ success: false, message: "Result not found" });
    }
    res.status(200).json({ success: true, message: "Result updated successfully", data: result });
  } catch (error) {
    next(error);
  }
};

const deleteResult = async (req, res, next) => {
  try {
    const result = await Result.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: "Result not found" });
    }
    res.status(200).json({ success: true, message: "Result deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getResults, getResultById, createResult, updateResult, deleteResult };
