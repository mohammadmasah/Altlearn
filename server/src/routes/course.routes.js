const express = require("express");
const router = express.Router();
const { createCourse, getAllCourses } = require("../controllers/course.controller");
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware


router.post("/", protect, isAdmin, createCourse);

router.get("/", protect, getAllCourses);


module.exports = router; 