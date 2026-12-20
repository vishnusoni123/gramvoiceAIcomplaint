import API from "./api";

export const getDashboardStats = async () => {

    const response = await API.get("/dashboard/stats");

    return response.data;

};

export const getComplaintAnalytics = async () => {

    const response = await API.get("/dashboard/analytics");

    return response.data;

};