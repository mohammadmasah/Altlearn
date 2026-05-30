const express = require("express");
const router = express.Router();
const {createLesson, getLesson} = require("../controllers/lesson.controller");

router.post("/", createLesson);
router.get("/:id", getLesson);

module.exports = router;