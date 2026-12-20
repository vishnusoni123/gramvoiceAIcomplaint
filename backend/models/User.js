const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
        },

        phone: {
            type: String,
            required: true,
            unique: true,
        },

        password: {
            type: String,
            required: true,
        },

        village: {
            type: String,
            default: "",
        },

        role: {
            type: String,
            enum: [
                "Citizen",
                "Department Staff",
                "Admin",
            ],
            default: "Citizen",
        },

        department: {
            type: String,
            default: "",
        },

        verified: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("User", userSchema);