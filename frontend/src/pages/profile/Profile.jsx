import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { useAuth } from "@/context/AuthContext";
import Button from "@/components/ui/Button";

function Profile() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 flex justify-center py-12">

                <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-10">

                    <div className="flex flex-col items-center">

                        <div className="w-28 h-28 rounded-full bg-blue-600 text-white flex items-center justify-center text-5xl font-bold">

                            {user?.name?.charAt(0).toUpperCase()}

                        </div>

                        <h1 className="text-3xl font-bold mt-5">

                            {user?.name}

                        </h1>

                        <p className="text-gray-500">

                            {user?.role}

                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mt-10">

                        <div>

                            <label className="font-semibold">

                                Name

                            </label>

                            <div className="border rounded-lg p-3 mt-2 bg-gray-50">

                                {user?.name}

                            </div>

                        </div>

                        <div>

                            <label className="font-semibold">

                                Email

                            </label>

                            <div className="border rounded-lg p-3 mt-2 bg-gray-50">

                                {user?.email}

                            </div>

                        </div>

                        <div>

                            <label className="font-semibold">

                                Phone

                            </label>

                            <div className="border rounded-lg p-3 mt-2 bg-gray-50">

                                {user?.phone}

                            </div>

                        </div>

                        <div>

                            <label className="font-semibold">

                                Village

                            </label>

                            <div className="border rounded-lg p-3 mt-2 bg-gray-50">

                                {user?.village}

                            </div>

                        </div>

                        <div>

                            <label className="font-semibold">

                                Role

                            </label>

                            <div className="border rounded-lg p-3 mt-2 bg-gray-50">

                                {user?.role}

                            </div>

                        </div>

                        <div>

                            <label className="font-semibold">

                                Department

                            </label>

                            <div className="border rounded-lg p-3 mt-2 bg-gray-50">

                                {user?.department || "N/A"}

                            </div>

                        </div>

                    </div>

                    <div className="mt-10 flex gap-4 justify-center">

                        <Button>

                            Edit Profile

                        </Button>

                        <Button

                            variant="danger"

                            onClick={handleLogout}

                        >

                            Logout

                        </Button>

                    </div>

                </div>

            </div>

        </>

    );

}

export default Profile;