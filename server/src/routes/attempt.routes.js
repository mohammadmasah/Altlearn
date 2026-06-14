const express = require("express");
const router = express.Router();
const { getStudentResults, createAttempt, getAttemptsByCourse } = require("../controllers/attempt.controller");
const { protect } = require("../middleware/auth.middleware");

router.post("/", protect, createAttempt);
router.get("/course/:courseId", protect, getAttemptsByCourse);
router.get("/:id/results", protect, getStudentResults);

module.exports = router;