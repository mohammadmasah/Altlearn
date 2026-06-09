const express = require("express");
const router = express.Router();

const {
    getPendingUsers,
    approveUser,
    rejectUser,
    importStudents,
    getApprovedStudents,
} = require("../controllers/admin.controller");

const {protect, isAdmin} = require("../middleware/auth.middleware");


router.get("/pending-users", protect, isAdmin, getPendingUsers); 

router.get("/students", protect, isAdmin, getApprovedStudents);

// router.patch("/users/approve/:id", protect, isAdmin, approveUser);

// router.patch("/users/reject/:id", protect, isAdmin, rejectUser);

router.patch("/approve/:id", protect, isAdmin, approveUser);

router.patch("/reject/:id", protect, isAdmin, rejectUser);

router.post("/import-students", protect, isAdmin, importStudents);

module.exports = router;