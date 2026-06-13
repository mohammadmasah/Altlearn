const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  importQuiz,
  getQuiz,
  createQuiz,
} = require("../controllers/quiz.controller");
const {protect, isAdmin} = require("../middleware/auth.middleware"); //Middleware
const validate = require("../middleware/validate.middleware");
const {quizSchema} = require("../validators/quiz.validator");

const upload = multer({storage: multer.memoryStorage()});

router.post("/import", protect, isAdmin, upload.single("file"), importQuiz);
router.get("/:id", protect, getQuiz);
router.post("/", protect, isAdmin, validate(quizSchema), createQuiz);

module.exports = router;
