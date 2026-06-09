const User = require("../models/User")
const getPendingUsers = async (req, res) => {
    try {
        const users = await User.find({
            status: "pending"
        }).select("-password");

        res.status(200).json(users);
    } catch (error) { ""
        res.status(500).json({
            message: error.message
        });
    }
};


const approveUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                status: "approved"
            },
            {
                new: true
            }
        );

        res.status(200).json({
            message: "User approved",
            user
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const rejectUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            {
                status: "rejected"
            },
            {
                new: true
            }
        );

        res.status(200).json({
            message: "User rejected",
            user
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



const importStudents = async (req, res) => {
    try {
        const students = req.body.students;
        
        if (!Array.isArray(students) || students.length === 0) {
            return res.status(400).json({message: "No students yet (?)"});
        }

        const createdStudents = [];

        for (const s of students) {
            const exists = await User.findOne({email: s.email});
            if (exists) continue;

            const student = await User.create({
                firstname: s.firstname,
                lastname: s.lastname,
                email: s.email,
                role: s.role || "student",
                password: Math.random().toString(36).slice(-10),
                status: "pending",
                isFirstLogin: true,
            });

            createdStudents.push(student);
        }

        res.status(201).json({
            message: `${createdStudents.length} students imported`,
            count: createdStudents.length,
        });
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


const getApprovedStudents = async (req, res) => {
    try {
        const students = await User.find({
            status: "approved",
            role: "student",
        }).select("-password");

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


module.exports = { getPendingUsers, approveUser, rejectUser, importStudents, getApprovedStudents};
