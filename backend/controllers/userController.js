const User = require("../models/User");
const bcrypt = require("bcryptjs");
const {
    DEPARTMENTS,
} = require("../constants/departments");

/*
====================================
REGISTER STAFF (Admin Only)
====================================
*/

const registerStaff = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            password,
            department,
        } = req.body;

        if (
            !name ||
            !email ||
            !phone ||
            !password ||
            !department
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const existing = await User.findOne({ email });

        if (existing) {
            return res.status(400).json({
                success: false,
                message: "Email already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const staff = await User.create({

            name,

            email,

            phone,

            password: hashedPassword,

            department,

            role: "Department Staff",

            verified: true,

        });

        res.status(201).json({

            success: true,

            message: "Staff Registered Successfully",

            user: staff,

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/*
====================================
GET ALL STAFF
====================================
*/

const getAllStaff = async (req, res) => {

    try {

        const { department } = req.query;

        let query = {
            role: "Department Staff",
        };

        if (department) {
            query.department = department;
        }

        const users = await User.find(query)
            .select("-password");

        res.json({
            success: true,
            users,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

/*
====================================
GET ALL USERS
====================================
*/

const getAllUsers = async (req, res) => {

    try {

        const users = await User.find()

            .select("-password");

        res.json({

            success: true,

            users,

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/*
====================================
DELETE USER
====================================
*/

const deleteUser = async (req, res) => {

    try {

        await User.findByIdAndDelete(req.params.id);

        res.json({

            success: true,

            message: "User Deleted",

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

module.exports = {

    registerStaff,

    getAllStaff,

    getAllUsers,

    deleteUser,

};