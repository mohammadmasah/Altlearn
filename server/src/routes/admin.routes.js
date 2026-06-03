const express = require("express");
const router = express.Router();
const { protect, isAdmin } = require("../middleware/auth.middleware");   //Middleware


const {
    getPendingUsers,
    approveUser,
    rejectUser
} = require("../controllers/admin.controller");

router.get("/pending-users", protect, isAdmin, getPendingUsers);

router.patch("/approve/:id", protect, isAdmin, approveUser);

router.patch("/reject/:id", protect, isAdmin, rejectUser);

module.exports = router;