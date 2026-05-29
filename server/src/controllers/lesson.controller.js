const Lesson = require("../models/Lesson");

const createLesson = async (req, res) => {
    try {
        const { title, htmlContent, courseId, availableFrom, order } = req.body;

        const lesson = await Lesson.create({
            title,
            htmlContent,
            courseId,
            availableFrom,
            order,
        });

        res.status(201).json({
            message: "Lesson created",
            lesson,
        });
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};


module.exports = {createLesson};