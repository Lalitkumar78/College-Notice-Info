const Notice = require("../models/Notice");

/**
 * @route   GET /api/notices
 * @access  Public
 * Supports: ?page=1&limit=10&category=exam&search=midterm&sort=-createdAt
 */
const getNotices = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const skip = (page - 1) * limit;

    const filter = { isPublished: true };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.search) filter.$text = { $search: req.query.search };

    const sort = req.query.sort ? req.query.sort.split(",").join(" ") : "-createdAt";

    const [notices, total] = await Promise.all([
      Notice.find(filter)
        .populate("postedBy", "name role")
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Notice.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: notices.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      data: notices,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/notices/:id
 * @access  Public
 */
const getNoticeById = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id).populate("postedBy", "name role");
    if (!notice) {
      return res.status(404).json({ success: false, message: "Notice not found" });
    }
    res.status(200).json({ success: true, data: notice });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/notices
 * @access  Private (admin, faculty)
 */
const createNotice = async (req, res, next) => {
  try {
    const notice = await Notice.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json({ success: true, message: "Notice published successfully", data: notice });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/notices/:id
 * @access  Private (admin, faculty who posted it)
 */
const updateNotice = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) {
      return res.status(404).json({ success: false, message: "Notice not found" });
    }

    const isOwner = notice.postedBy.toString() === req.user._id.toString();
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ success: false, message: "You can only edit notices you created" });
    }

    Object.assign(notice, req.body);
    await notice.save();

    res.status(200).json({ success: true, message: "Notice updated successfully", data: notice });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/notices/:id
 * @access  Private (admin, faculty who posted it)
 */
const deleteNotice = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) {
      return res.status(404).json({ success: false, message: "Notice not found" });
    }

    const isOwner = notice.postedBy.toString() === req.user._id.toString();
    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({ success: false, message: "You can only delete notices you created" });
    }

    await notice.deleteOne();
    res.status(200).json({ success: true, message: "Notice deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getNotices, getNoticeById, createNotice, updateNotice, deleteNotice };
