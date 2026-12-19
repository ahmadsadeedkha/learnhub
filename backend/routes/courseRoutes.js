const express = require("express");
const {
  addLesson,
  createCourse,
  deleteCourse,
  getCourse,
  listCourses,
  updateCourse
} = require("../controllers/courseController");
const { allowRoles, protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", listCourses);
router.get("/:id", getCourse);
router.post("/", protect, allowRoles("admin", "instructor"), createCourse);
router.put("/:id", protect, allowRoles("admin", "instructor"), updateCourse);
router.delete("/:id", protect, allowRoles("admin", "instructor"), deleteCourse);
router.post("/:id/lessons", protect, allowRoles("admin", "instructor"), addLesson);

module.exports = router;
