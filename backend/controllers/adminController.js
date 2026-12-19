const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");
const User = require("../models/User");

async function listUsers(req, res, next) {
  try {
    const users = await User.find().select("name email role createdAt").sort({ createdAt: -1 });
    return res.json(users);
  } catch (error) {
    return next(error);
  }
}

async function analytics(req, res, next) {
  try {
    const [users, courses, enrollments] = await Promise.all([
      User.countDocuments(),
      Course.countDocuments(),
      Enrollment.countDocuments()
    ]);
    return res.json({ users, courses, enrollments });
  } catch (error) {
    return next(error);
  }
}

async function updateUserRole(req, res, next) {
  try {
    const { role } = req.body || {};
    if (!["admin", "instructor", "student"].includes(role)) {
      return res.status(400).json({ message: "Choose admin, instructor, or student as the account role." });
    }
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot change your own administrator role." });
    }
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select("name email role createdAt");
    if (!user) return res.status(404).json({ message: "User not found." });
    return res.json(user);
  } catch (error) {
    return next(error);
  }
}

module.exports = { listUsers, analytics, updateUserRole };
