const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { Timestamp } = require("mongodb");

const userSchema = new mongoose.Schema(
    {
        firstname: {
            type: String,
            require: true,
            trim: true
        },

        lastname: {
            type: String,
            require: true,
            trim: true
        },

        email: {
            type: String,
            require: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Email invalide']
        },

        password: {
            type: String,
            require: true
        },

        role: {
            type: String,
            enum: ["admin", "student"],
            default: "student"
        },

        isFirstLogin: {
            type: Boolean,
            default: true
        },


        courses: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Courses"
            }
        ]
    },

    {
        Timestamp: true
    }
);

userSchema.pre('save', async function (next) {
    if (!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10);
    next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);

