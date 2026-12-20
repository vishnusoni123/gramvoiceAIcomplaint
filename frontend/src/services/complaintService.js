import API from "./api";

// Register Complaint
export const createComplaint = async (formData) => {
    const res = await API.post("/complaints", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
};

// Get Complaints
export const getComplaints = async (params = {}) => {
    const res = await API.get("/complaints", {
        params,
    });

    return res.data;
};

// Get Assigned Complaints (Staff)
export const getAssignedComplaints = async () => {

    const res = await API.get("/complaints/assigned");

    return res.data;

};

// Update Status
export const updateComplaintStatus = async (id, status) => {
    const res = await API.put(`/complaints/${id}`, {
        status,
    });

    return res.data;
};

// ⭐ NEW
export const assignComplaint = async (complaintId, staffId) => {

    const res = await API.put(

        "/complaints/assign",

        {

            complaintId,

            staffId,

        }

    );

    return res.data;

};

export const getComplaintById = async (id) => {

    const res = await API.get(`/complaints/${id}`);

    return res.data;

};