import API from "./api";

// Get all staff
export const getAllStaff = async (department = "") => {

    const res = await API.get("/users/staff", {
        params: { department },
    });

    return res.data;
};

// Register staff
export const registerStaff = async (data) => {

    const res = await API.post(
        "/users/register-staff",
        data
    );

    return res.data;
};

// Get all users
export const getAllUsers = async () => {

    const res = await API.get("/users");

    return res.data;
};

// Delete user
export const deleteUser = async (id) => {

    const res = await API.delete(`/users/${id}`);

    return res.data;
};