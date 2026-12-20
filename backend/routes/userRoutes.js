const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    registerStaff,
    getAllStaff,
    getAllUsers,
    deleteUser,
} = require("../controllers/userController");

// ===============================
// Admin Only Routes
// ===============================

// Register New Staff
router.post(
    "/register-staff",
    authMiddleware,
    roleMiddleware("Admin"),
    registerStaff
);

// Get All Staff
router.get(
    "/staff",
    authMiddleware,
    roleMiddleware("Admin"),
    getAllStaff
);

// Get All Users
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getAllUsers
);

// Delete User
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteUser
);

module.exports = router;