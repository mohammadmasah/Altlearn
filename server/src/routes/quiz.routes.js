const express = require("express");
const router = express.Router();
const multer = require("multer");
const { importQuiz, getQuiz } = require("../controllers/quiz.controller");
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware

const upload = multer({ storage: multer.memoryStorage() });     // possible mettre aussi diskStorage() pour sauvagardér les fichies permenant

router.post("/import", protect, isAdmin, upload.single("file"), importQuiz);
router.get("/:id", protect, getQuiz);

module.exports = router;