import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "@/services/api";
import Button from "@/components/ui/Button";

function Register() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        village: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {

            setLoading(true);

            await API.post("/auth/send-otp", {
                email: formData.email,
            });

            sessionStorage.setItem(
                "registerData",
                JSON.stringify(formData)
            );

            navigate("/verify-otp");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to send OTP"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 flex justify-center items-center p-6">

            <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full grid md:grid-cols-2 overflow-hidden">

                {/* Left */}

                <div className="hidden md:flex flex-col justify-center items-center bg-blue-700 text-white p-10">

                    <h1 className="text-4xl font-bold mb-5">
                        GramVoice AI
                    </h1>

                    <p className="text-center text-lg leading-8">

                        Register once and submit AI-powered
                        complaints anytime.

                    </p>

                </div>

                {/* Right */}

                <div className="p-10">

                    <h2 className="text-3xl font-bold text-center mb-7">
                        Create Account
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-4"
                    >

                        <input
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-xl p-4"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-xl p-4"
                        />

                        <input
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-xl p-4"
                        />

                        <input
                            name="village"
                            placeholder="Village / City"
                            value={formData.village}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-xl p-4"
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-xl p-4"
                        />

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-xl p-4"
                        />

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold"
                        >

                            {
                                loading
                                    ? "Sending OTP..."
                                    : "Send OTP"
                            }

                        </Button>

                    </form>

                    <p className="text-center mt-6">

                        Already have an account?

                        <Link
                            to="/login"
                            className="text-blue-600 font-bold ml-2"
                        >
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>

    );

}

export default Register;