const express = require("express");
const router = express.Router();
const {getPendingUsers, approveUser, rejectUser} = require("../controllers/admin.controller");
// const {protect, isAdmin} = require("../middleware/auth.middleware");


router.get("/pending-users", getPendingUsers);

router.patch("/approve/:id", approveUser);

router.patch("/reject/:id", rejectUser);


module.exports = router;