const express = require("express");
const router = express.Router();
const multer = require("multer");
const { importQuiz } = require("../controllers/quiz.controller");

const upload = multer({storage: multer.memoryStorage()});     // put mettre aussi diskStorage() pour sauvagardér les fichies permenant

router.post("/import", upload.single("file"), importQuiz);

module.exports = router;