import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";

import API from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import Captcha from "@/components/common/Captcha";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [captchaValid, setCaptchaValid] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!captchaValid) {
            return toast.error("Please verify the CAPTCHA.");
        }

        try {
            setLoading(true);

            const { data } = await API.post("/auth/login", formData);

            login(data.user, data.token);

            toast.success(`Welcome ${data.user.name}!`);

            switch (data.user.role) {
                case "Admin":
                    navigate("/admin");
                    break;

                case "Department Staff":
                    navigate("/staff");
                    break;

                default:
                    navigate("/citizen");
            }
        } catch (error) {
            console.error(error);

            toast.error(
                error.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

                {/* Left Panel */}
                <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-blue-700 to-indigo-800 text-white p-10">

                    <h1 className="text-4xl font-bold mb-4">
                        GramVoice AI
                    </h1>

                    <p className="text-center text-lg leading-8">
                        AI Powered Smart Grievance
                        <br />
                        Management System
                    </p>

                    <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="AI Illustration"
                        className="w-64 mt-10"
                    />
                </div>

                {/* Right Panel */}
                <div className="p-8 md:p-10">

                    <h2 className="text-3xl font-bold text-center">
                        Welcome Back 👋
                    </h2>

                    <p className="text-gray-500 text-center mt-2 mb-8">
                        Login to your account
                    </p>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >

                        {/* Email */}
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Password */}
                        <div className="relative">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-xl p-4 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>

                        </div>

                        {/* Captcha */}
                        <Captcha onValidate={setCaptchaValid} />

                        {/* Login Button */}
                        <Button
                            type="submit"
                            disabled={loading || !captchaValid}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-semibold transition duration-300"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </Button>

                    </form>

                    {/* Register */}
                    <div className="mt-8 text-center">

                        <p className="text-gray-600">
                            Don't have an account?
                        </p>

                        <Link
                            to="/register"
                            className="inline-block mt-2 text-blue-600 font-semibold hover:underline"
                        >
                            Create an Account
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;