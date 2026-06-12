const express = require("express");
const router = express.Router();
const { getStudentResults } = require("../controllers/attempt.controller");
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware


router.get("/:id/results", protect, getStudentResults);

module.exports = router;