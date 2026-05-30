const express = require("express");
const router = express.Router();
const multer = require("multer");
const { importQuiz, getQuiz } = require("../controllers/quiz.controller");

const upload = multer({storage: multer.memoryStorage()});     // possible mettre aussi diskStorage() pour sauvagardér les fichies permenant

router.post("/import", upload.single("file"), importQuiz);
router.get("/:id", getQuiz);

module.exports = router;