const OTP = require("../models/OTP");
const User = require("../models/User");
const generateOTP = require("../utils/generateOTP");
const sendOTPEmail = require("../utils/sendOTP");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* ===========================
   SEND OTP
=========================== */

const sendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required",
            });
        }

        // Check existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        // Generate OTP
        const otp = generateOTP();

        // Remove previous OTP
        await OTP.deleteMany({ email });

        // Save OTP
        await OTP.create({
            email,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        });

        // Send Email
        await sendOTPEmail(email, otp);

        return res.status(200).json({
            success: true,
            message: "OTP Generated Successfully",
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


/* ===========================
   VERIFY OTP & REGISTER
=========================== */

const verifyOTP = async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            password,
            village,
            otp,
        } = req.body;

        if (
            !name ||
            !email ||
            !phone ||
            !password ||
            !otp
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        // Already registered?
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        // Find OTP
        const otpRecord = await OTP.findOne({ email });

        if (!otpRecord) {
            return res.status(400).json({
                success: false,
                message: "OTP not found",
            });
        }

        // Expired?
        if (new Date() > otpRecord.expiresAt) {

            await OTP.deleteOne({ email });

            return res.status(400).json({
                success: false,
                message: "OTP Expired",
            });

        }

        // Wrong OTP?
        if (otpRecord.otp !== otp) {

            return res.status(400).json({
                success: false,
                message: "Invalid OTP",
            });

        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User
        const user = await User.create({
            name,
            email,
            phone,
            village,
            password: hashedPassword,
            verified: true,
        });

        // Delete OTP
        await OTP.deleteOne({ email });

        return res.status(201).json({
            success: true,
            message: "Registration Successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                village: user.village,
                role: user.role,
            },
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};


/* ===========================
   LOGIN
=========================== */

const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password",
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        console.log("LOGIN SUCCESS");
        console.log("EMAIL:", user.email);
        console.log("ROLE:", user.role);
        console.log("DEPARTMENT:", user.department);

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                village: user.village,
                role: user.role,
                department: user.department,
            },
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    sendOTP,
    verifyOTP,
    login,
};