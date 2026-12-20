const express = require("express");
const router = express.Router();

const upload = require("../config/multer");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    createComplaint,
    getAllComplaints,
    getAssignedComplaints,
    updateComplaintStatus,
    assignComplaint,
    getComplaintById,
} = require("../controllers/complaintController");

router.post("/", upload.single("image"), createComplaint);

router.get("/", getAllComplaints);

router.get(
    "/assigned",
    authMiddleware,
    roleMiddleware("Department Staff"),
    getAssignedComplaints
);

router.put("/assign", authMiddleware, roleMiddleware("Admin"), assignComplaint);

router.get(
    "/:id",
    authMiddleware,
    getComplaintById
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin", "Department Staff"),
    updateComplaintStatus
);

module.exports = router;