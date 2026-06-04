const express = require("express");
const router = express.Router();
const multer = require("multer");
const { importUsers, getUsers, getUser, deleteUser, updateUser, updatePassword } = require("../controllers/user.controller");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/import", upload.single("file"), importUsers);
router.get("/", getUsers);
router.get("/:id", getUser);
router.delete("/:id", deleteUser);
router.patch("/:id", updateUser);
router.patch("/:id/password", updatePassword);

module.exports = router