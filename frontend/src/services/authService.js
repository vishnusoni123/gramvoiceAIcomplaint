import API from "./api";

// Register - Send OTP
export const sendOTP = async (email) => {
    const res = await API.post("/auth/send-otp", { email });
    return res.data;
};

// Verify OTP & Create User
export const verifyOTP = async (data) => {
    const res = await API.post("/auth/verify-otp", data);
    return res.data;
};

// Login
export const loginUser = async (data) => {
    const res = await API.post("/auth/login", data);
    return res.data;
};