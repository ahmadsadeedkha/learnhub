const express = require("express");
const { analytics, listUsers, updateUserRole } = require("../controllers/adminController");
const { allowRoles, protect } = require("../middleware/auth");

const router = express.Router();
router.use(protect, allowRoles("admin"));
router.get("/users", listUsers);
router.patch("/users/:id/role", updateUserRole);
router.get("/analytics", analytics);

module.exports = router;
