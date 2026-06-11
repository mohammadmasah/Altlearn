const Course = require("../models/Course");

 
const createCourse = async (req, res) => {
    try {
        const {title, description, category, imageUrl} = req.body;

        const course = await Course.create({
            title,
            description,
            category,
            imageUrl,
        });

        res.status(201).json({
            message: "Course created",
            course,
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};


const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find();

        res.status(200).json({
            message: "Courses returned",
            courses,
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};

module.exports = { createCourse, getAllCourses };