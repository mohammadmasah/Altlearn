const express = require("express");
const router = express.Router();
const { createCourse, getAllCourses, getCours, editCours, deleteCours, assignStudent, getStudentCourses } = require("../controllers/course.controller");
const { getCoursLessons } = require("../controllers/lesson.controller");
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware


router.get('/my-courses', protect, getStudentCourses);
router.get("/:id/lessons", protect, getCoursLessons)
router.post("/", protect, isAdmin, createCourse);
router.get("/", protect, getAllCourses);
router.get("/:id", protect, getCours);
router.patch("/:id", protect, isAdmin, editCours);
router.delete("/:id", protect, isAdmin, deleteCours);
router.patch("/:id/assign", protect, isAdmin, assignStudent);


module.exports = router; 