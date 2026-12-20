import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "@/services/api";

function VerifyOTP() {

    const navigate = useNavigate();

    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [timer, setTimer] = useState(60);

    const registerData = JSON.parse(
        sessionStorage.getItem("registerData")
    );

    useEffect(() => {

        if (!registerData) {
            navigate("/register");
            return;
        }

        const interval = setInterval(() => {
            setTimer((prev) => {

                if (prev <= 1) {
                    clearInterval(interval);
                    return 0;
                }

                return prev - 1;

            });
        }, 1000);

        return () => clearInterval(interval);

    }, []);

    const handleVerify = async (e) => {
        e.preventDefault();

        console.log("Verify button clicked");

        try {
            setLoading(true);

            console.log("Sending request...");

            const res = await API.post("/auth/verify-otp", {
                ...registerData,
                otp,
            });

            console.log("Backend Response:", res.data);

            sessionStorage.removeItem("registerData");

            alert("Registration Successful");

            console.log("Navigating to login...");

            navigate("/login");

        } catch (error) {

            console.log("Verify Error:", error);

            alert(
                error.response?.data?.message ||
                "OTP Verification Failed"
            );

        } finally {

            setLoading(false);

        }
    };

    const resendOTP = async () => {

        try {

            await API.post("/auth/send-otp", {
                email: registerData.email,
            });

            setTimer(60);

            alert("OTP Sent Again");

        } catch (error) {

            alert("Unable to resend OTP");

        }

    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 to-indigo-100">

            <div className="bg-white shadow-2xl rounded-3xl p-10 w-[450px]">

                <h1 className="text-3xl font-bold text-center mb-3">

                    Verify OTP

                </h1>

                <p className="text-center text-gray-500 mb-8">

                    OTP sent to

                    <br />

                    <span className="font-bold">

                        {registerData?.email}

                    </span>

                </p>

                <form
                    onSubmit={handleVerify}
                    className="space-y-6"
                >

                    <input

                        type="text"

                        placeholder="Enter OTP"

                        value={otp}

                        onChange={(e) =>
                            setOtp(e.target.value)
                        }

                        className="w-full border rounded-xl p-4 text-center text-2xl tracking-[10px]"

                        maxLength={6}

                        required

                    />

                    <button

                        type="submit"

                        disabled={loading}

                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold"

                    >

                        {

                            loading

                                ? "Verifying..."

                                : "Verify OTP"

                        }

                    </button>

                </form>

                <div className="text-center mt-6">

                    {

                        timer > 0

                            ?

                            <p>

                                Resend OTP in

                                <span className="font-bold">

                                    {" "} {timer}s

                                </span>

                            </p>

                            :

                            <button

                                onClick={resendOTP}

                                className="text-blue-600 font-bold"

                            >

                                Resend OTP

                            </button>

                    }

                </div>

            </div>

        </div>

    );

}

export default VerifyOTP;