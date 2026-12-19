const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

async function enroll(req, res, next) {
  try {
    const { courseId } = req.body || {};
    if (!courseId) return res.status(400).json({ message: "Course ID is required." });
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found." });

    const existing = await Enrollment.findOne({ student: req.user._id, course: courseId });
    if (existing) return res.status(409).json({ message: "You are already enrolled in this course." });

    const enrollment = await Enrollment.create({ student: req.user._id, course: courseId });
    await enrollment.populate({ path: "course", populate: { path: "instructor", select: "name" } });
    return res.status(201).json(enrollment);
  } catch (error) {
    return next(error);
  }
}

async function myCourses(req, res, next) {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate({ path: "course", populate: { path: "instructor", select: "name" } })
      .sort({ createdAt: -1 });
    return res.json(enrollments);
  } catch (error) {
    return next(error);
  }
}

async function updateProgress(req, res, next) {
  try {
    const progress = Number(req.body?.progress);
    if (!Number.isFinite(progress) || progress < 0 || progress > 100) {
      return res.status(400).json({ message: "Progress must be a number from 0 to 100." });
    }
    const enrollment = await Enrollment.findOneAndUpdate(
      { _id: req.params.id, student: req.user._id },
      { progress },
      { new: true, runValidators: true }
    ).populate("course");
    if (!enrollment) return res.status(404).json({ message: "Your enrollment was not found." });
    return res.json(enrollment);
  } catch (error) {
    return next(error);
  }
}

module.exports = { enroll, myCourses, updateProgress };
