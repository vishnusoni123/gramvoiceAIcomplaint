const express = require("express");
const router = express.Router();
const sendEmail = require("../utils/sendEmail");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    sendOTP,
    verifyOTP,
    login,
} = require("../controllers/authController");

router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);
router.post("/login", login);

router.get(
    "/admin",
    authMiddleware,
    roleMiddleware("Admin"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Admin"
        });
    }
);

router.get(
    "/staff",
    authMiddleware,
    roleMiddleware("Department Staff", "Admin"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Staff"
        });
    }
);

router.get(
    "/citizen",
    authMiddleware,
    roleMiddleware("Citizen"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome Citizen"
        });
    }
);

router.get("/test-email", async (req, res) => {

    try {

        await sendEmail(

            process.env.EMAIL_USER,

            "GramVoice AI Test",

            `
            <h2>Email Test Successful 🎉</h2>

            <p>Your GramVoice AI email service is working correctly.</p>

            `
        );

        res.json({

            success: true,

            message: "Email Sent Successfully"

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

});

module.exports = router;