const classifyComplaint = (text) => {

    const complaint = text.toLowerCase();

    // Water Department
    if (
        complaint.includes("water") ||
        complaint.includes("pani") ||
        complaint.includes("handpump") ||
        complaint.includes("pipeline") ||
        complaint.includes("tap")
    ) {
        return {
            department: "Water Department",
            priority: "High",
        };
    }

    // Electricity Department
    if (
        complaint.includes("electricity") ||
        complaint.includes("bijli") ||
        complaint.includes("light") ||
        complaint.includes("power")
    ) {
        return {
            department: "Electricity Department",
            priority: "High",
        };
    }

    // Road Department
    if (
        complaint.includes("road") ||
        complaint.includes("sadak") ||
        complaint.includes("pothole")
    ) {
        return {
            department: "Road Department",
            priority: "Medium",
        };
    }

    // Sanitation
    if (
        complaint.includes("garbage") ||
        complaint.includes("kachra") ||
        complaint.includes("clean") ||
        complaint.includes("drain")
    ) {
        return {
            department: "Sanitation Department",
            priority: "Medium",
        };
    }

    // Health
    if (
        complaint.includes("hospital") ||
        complaint.includes("doctor") ||
        complaint.includes("medicine") ||
        complaint.includes("health")
    ) {
        return {
            department: "Health Department",
            priority: "High",
        };
    }

    return {
        department: "General Administration",
        priority: "Medium",
    };

};

module.exports = classifyComplaint;