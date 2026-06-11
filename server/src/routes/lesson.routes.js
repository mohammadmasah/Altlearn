const express = require("express");
const router = express.Router();
const { createLesson, getLesson, getCoursLessons } = require("../controllers/lesson.controller");
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware

router.post("/", protect, isAdmin, createLesson);
router.get("/course/:courseId", protect, getCoursLessons);
router.get("/:id", protect, getLesson);

module.exports = router;