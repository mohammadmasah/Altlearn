const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth.middleware');
const { getProgress, saveProgress } = require("../controllers/progress.controller");

router.get("/:courseId", protect, getProgress);
router.post("/:courseId", protect, saveProgress);

module.exports = router;