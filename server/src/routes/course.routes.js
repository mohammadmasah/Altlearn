const express = require("express");
const router = express.Router();
const { createCourse, getAllCourses, getCours, editCours, deleteCours, assignStudent } = require("../controllers/course.controller");
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware


router.post("/", protect, isAdmin, createCourse);
router.get("/", protect, getAllCourses);
router.get("/:id", protect, getCours);
router.patch("/:id", protect, isAdmin, editCours);
router.delete("/:id", protect, isAdmin, deleteCours);
router.patch("/:id/assign", protect, isAdmin, assignStudent)


module.exports = router; 