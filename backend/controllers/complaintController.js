const Complaint = require("../models/Complaint");
const sendEmail = require("../utils/sendEmail");
const classifyComplaint = require("../services/classifyComplaint");
const analyzeComplaint = require("../services/geminiService");
const STATUS = require("../constants/status");
const {
    DEPARTMENTS,
} = require("../constants/departments");

// =============================
// Create Complaint
// =============================
const createComplaint = async (req, res) => {
    try {

        const {
            title,
            description,
            category,
            village,
            citizen,
        } = req.body;

        let aiResult = {};

        try {

            const aiResponse = await analyzeComplaint(description);

            aiResult = JSON.parse(
                aiResponse
                    .replace(/```json/g, "")
                    .replace(/```/g, "")
                    .trim()
            );

        } catch (error) {

            console.log("Gemini Failed. Using Local Classifier...");

            aiResult = classifyComplaint(description);

        }

        const complaint = await Complaint.create({

            title,

            description,

            category,

            village,

            citizen,

            department: aiResult.department,

            priority: aiResult.priority,

            image: req.file ? req.file.filename : "",

            history: [

                {

                    status: "Pending",

                    updatedBy: citizen,

                },

            ],

        });

        res.status(201).json({
            success: true,
            message: "Complaint Registered Successfully",
            complaint,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// =============================
// Get All Complaints
// =============================
const getAllComplaints = async (req, res) => {

    try {

        const {
            search,
            department,
            status,
            citizen,
        } = req.query;

        let query = {};

        if (department && department !== "All") {
            query.department = department;
        }

        if (status && status !== "All") {
            query.status = status;
        }

        if (citizen) {
            query.citizen = citizen;
        }

        let complaints = await Complaint.find(query)
            .populate("citizen", "name email")
            .populate("assignedTo", "name department")
            .populate("assignedBy", "name")
            .sort({ createdAt: -1 });

        if (search) {

            const keyword = search.toLowerCase();

            complaints = complaints.filter((item) =>

                item.title.toLowerCase().includes(keyword) ||

                item.description.toLowerCase().includes(keyword) ||

                item.village.toLowerCase().includes(keyword) ||

                item.department.toLowerCase().includes(keyword)

            );

        }

        res.json({
            success: true,
            complaints,
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const getAssignedComplaints = async (req, res) => {

    try {

        const complaints = await Complaint.find({

            assignedTo: req.user.id,

        })

            .populate("citizen", "name email")

            .sort({

                createdAt: -1,

            });

        res.json({

            success: true,

            complaints,

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

// =============================
// Update Complaint Status
// =============================
const updateComplaintStatus = async (req, res) => {

    try {

        const { status, remarks } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {

            return res.status(404).json({
                success: false,
                message: "Complaint not found",
            });

        }

        // Update complaint fields
        complaint.status = status;

        if (remarks) {

            complaint.remarks = remarks;

        }

        // Add timeline history
        complaint.history.push({

            status,

            updatedBy: req.user.id,

            date: new Date(),

        });

        await complaint.save();
        await complaint.populate("citizen");

        if (status === "Resolved") {

            await sendEmail(

                complaint.citizen.email,

                "Complaint Resolved - GramVoice AI",

                `

        <h2>Hello ${complaint.citizen.name}</h2>

        <p>Your complaint has been resolved successfully.</p>

        <hr>

        <b>Complaint :</b> ${complaint.title}<br>

        <b>Status :</b> Resolved

        <br><br>

        Thank you for using GramVoice AI.

        `

            );

        }

        res.json({

            success: true,

            message: "Complaint Updated Successfully",

            complaint,

        });

    }

    catch (error) {

        console.log("STATUS UPDATE ERROR:");
        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

const assignComplaint = async (req, res) => {

    console.log("===== ASSIGN API =====");
    console.log("BODY:", req.body);
    console.log("USER:", req.user);
    console.log("======================");

    try {

        const { complaintId, staffId } = req.body;

        const complaint = await Complaint.findByIdAndUpdate(

            complaintId,

            {

                assignedTo: staffId,

                assignedBy: req.user.id,

                status: STATUS.ASSIGNED,

            },

            {

                new: true,

            }

        )

            .populate("citizen")

            .populate("assignedTo");

        if (!complaint) {

            await sendEmail(

                complaint.citizen.email,

                "Complaint Assigned - GramVoice AI",

                `

    <h2>Hello ${complaint.citizen.name}</h2>

    <p>Your complaint has been assigned.</p>

    <hr>

    <b>Complaint :</b> ${complaint.title}<br>

    <b>Department :</b> ${complaint.department}<br>

    <b>Assigned Staff :</b> ${complaint.assignedTo.name}<br>

    <b>Status :</b> Assigned

    <br><br>

    We are working on your complaint.

    `

            );

        }

        res.json({

            success: true,

            message: "Complaint Assigned Successfully",

            complaint,

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

const getComplaintById = async (req, res) => {

    try {

        const complaint = await Complaint.findById(req.params.id)

            .populate("citizen", "name email")

            .populate("assignedTo", "name email");

        if (!complaint) {

            return res.status(404).json({

                success: false,

                message: "Complaint not found",

            });

        }

        res.json({

            success: true,

            complaint,

        });

    }

    catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

module.exports = {
    createComplaint,
    getAllComplaints,
    getAssignedComplaints,
    getComplaintById,
    updateComplaintStatus,
    assignComplaint,
};