const express = require("express");
const router = express.Router();
const {createLesson} = require("../controllers/lesson.controller");

router.post("/", createLesson);

module.exports = router;