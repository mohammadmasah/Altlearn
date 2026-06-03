const express = require("express");
const router = express.Router();
const multer = require("multer");
const { importUsers, getUsers, getUser } = require("../controllers/user.controller");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/import", upload.single("file"), importUsers);
router.get("/", getUsers);
router.get("/:id", getUser);

module.exports = router