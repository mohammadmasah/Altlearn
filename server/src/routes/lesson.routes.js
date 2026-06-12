const express = require("express");
const router = express.Router();
const { createLesson, getLesson, getCoursLessons, updateLesson, deleteLesson } = require("../controllers/lesson.controller");
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware

router.post("/", protect, isAdmin, createLesson);
router.get("/course/:courseId", protect, getCoursLessons);
router.get("/:id", protect, getLesson);
router.patch("/:id", protect, isAdmin, updateLesson);
router.delete("/:id", protect, isAdmin, deleteLesson);

module.exports = router;