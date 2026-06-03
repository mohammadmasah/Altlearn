const express = require("express");
const router = express.Router();
const {getStudentResults} = require("../controllers/attempt.controller");

router.get("/:id/results", getStudentResults);

module.exports = router;