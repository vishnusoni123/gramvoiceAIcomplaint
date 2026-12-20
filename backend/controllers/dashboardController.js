const Complaint = require("../models/Complaint");

const getStats = async (req, res) => {
    try {
        const complaints = await Complaint.find();

        const stats = {
            totalComplaints: complaints.length,
            water: 0,
            electricity: 0,
            roads: 0,
            general: 0,
            highPriority: 0,
        };

        complaints.forEach((c) => {
            if (c.department === "Water") stats.water++;
            else if (c.department === "Electricity") stats.electricity++;
            else if (c.department === "Roads") stats.roads++;
            else stats.general++;

            if (
                c.priority === "High" ||
                c.priority === "Emergency"
            ) {
                stats.highPriority++;
            }
        });

        res.json({
            success: true,
            stats,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = { getStats };