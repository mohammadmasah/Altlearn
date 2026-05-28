const User = require("../models/User");

const register = async (req, res) => {
    try {
        const { firstname, lastname, email, password, role } = req.body;

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(409).json({ message: "Email already exist" })
        }

        const user = await User.create({ firstname, lastname, email, password, role });

        res.status(201).json({
            message: "User created",
            user: {
                id: user._id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role
            },
        });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

module.exports = { register };