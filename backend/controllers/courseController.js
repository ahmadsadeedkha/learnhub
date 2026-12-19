const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

const coursePopulation = { path: "instructor", select: "name email" };

async function listCourses(req, res, next) {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = new RegExp(String(req.query.category).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    }
    if (req.query.search) {
      const search = String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [{ title: new RegExp(search, "i") }, { description: new RegExp(search, "i") }];
    }
    const courses = await Course.find(filter).populate(coursePopulation).sort({ createdAt: -1 });
    return res.json(courses);
  } catch (error) {
    return next(error);
  }
}

async function getCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id).populate(coursePopulation);
    if (!course) return res.status(404).json({ message: "Course not found." });
    return res.json(course);
  } catch (error) {
    return next(error);
  }
}

async function createCourse(req, res, next) {
  try {
    const { title, description, category, price } = req.body || {};
    if (!title || !description || !category) {
      return res.status(400).json({ message: "Title, description, and category are required." });
    }
    const course = await Course.create({
      title,
      description,
      category,
      price: price === "" || price === undefined ? 0 : price,
      instructor: req.user._id
    });
    await course.populate(coursePopulation);
    return res.status(201).json(course);
  } catch (error) {
    return next(error);
  }
}

async function updateCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found." });
    if (req.user.role !== "admin" && course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only edit courses you created." });
    }

    const { title, description, category, price } = req.body || {};
    if (title !== undefined) course.title = title;
    if (description !== undefined) course.description = description;
    if (category !== undefined) course.category = category;
    if (price !== undefined) course.price = price;
    await course.save();
    await course.populate(coursePopulation);
    return res.json(course);
  } catch (error) {
    return next(error);
  }
}

async function deleteCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found." });
    if (req.user.role !== "admin" && course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete courses you created." });
    }
    await Enrollment.deleteMany({ course: course._id });
    await course.deleteOne();
    return res.json({ message: "Course deleted." });
  } catch (error) {
    return next(error);
  }
}

async function addLesson(req, res, next) {
  try {
    const { title, description = "", url = "" } = req.body || {};
    if (!title) return res.status(400).json({ message: "Lesson title is required." });
    if (url) {
      let parsedUrl;
      try {
        parsedUrl = new URL(url);
      } catch {
        return res.status(400).json({ message: "Lesson URL must be a valid HTTPS or HTTP link." });
      }
      if (!["https:", "http:"].includes(parsedUrl.protocol)) {
        return res.status(400).json({ message: "Lesson URL must use HTTPS or HTTP." });
      }
    }
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found." });
    if (req.user.role !== "admin" && course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only add lessons to courses you created." });
    }
    course.lessons.push({ title, description, url });
    await course.save();
    return res.status(201).json(course.lessons[course.lessons.length - 1]);
  } catch (error) {
    return next(error);
  }
}

module.exports = { listCourses, getCourse, createCourse, updateCourse, deleteCourse, addLesson };
