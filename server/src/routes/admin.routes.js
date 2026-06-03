const express = require("express");
const router = express.Router();
const {getPendingUsers, approveUser, rejectUser, getAllUsers,} = require("../controllers/admin.controller");


router.get("/pending-users", getPendingUsers);
router.get("/users", getAllUsers);
router.patch("/users/:id/approve", approveUser);
router.patch("/users/:id/reject", rejectUser);


module.exports = router;