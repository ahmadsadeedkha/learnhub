const express = require("express");
const { login, register, publicUser } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, (req, res) => res.json(publicUser(req.user)));

module.exports = router;
