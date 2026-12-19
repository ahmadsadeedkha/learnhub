const express = require("express");
const { enroll, myCourses, updateProgress } = require("../controllers/enrollmentController");
const { allowRoles, protect } = require("../middleware/auth");

const router = express.Router();

router.post("/enroll", protect, allowRoles("student"), enroll);
router.get("/my-courses", protect, allowRoles("student"), myCourses);
router.patch("/enrollments/:id/progress", protect, allowRoles("student"), updateProgress);

module.exports = router;
