const User = require("../models/User");
const Notification = require("../models/Notification");


const getPendingUsers = async(req, res) => {
    try {
        const pendingUsers = await User.find({status:"pending"}).select("-password");

        res.status(200).json({
            message: "Pending users returned",
            count: pendingUsers.length,
            users: pendingUsers,
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};


const approveUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({message: "User ain't found"});
        }

        if (user.status === "approved") {
            return res.status(400).json({message: "User is already approved"});
        }
        user.status = "approved";
        await user.save();

        await Notification.create({
            userId: user._id,
            message: `Welcome ${user.firstname}! Your account has been approved. You can login now :)`,
            read: false,
        });

        res.status(200).json({
            message: "User approved successfully !",
            user: {
                id: user._id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role,
                status: user.status,
            },
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};


const rejectUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({message:"User ain't found"});
        }

        if (user.status === "rejected") {
            return res.status(400).json({message: "User is already rejected!"});
        }

        user.status = "rejected";
        await user.save();

        await Notification.create({
            userId: user._id,
            message: `Sorry ${user.firstname}, your account registration has been rejected. Please contact your administrator.`,
            read: false,
        });

        res.status(200).json({
            message: "User rejected",
            user: {
                id: user._id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role,
                status: user.status,
            },
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};


const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            message: "Users returned",
            count: users.length,
            users,
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};


module.exports = {getPendingUsers, approveUser, rejectUser, getAllUsers};