const express = require("express");
const router = express.Router();
const multer = require("multer");
const { importUsers } = require("../controllers/user.controller");

const upload = multer({storage: multer.memoryStorage()});

router.post("/import", upload.single("file"), importUsers);

module.exports = router