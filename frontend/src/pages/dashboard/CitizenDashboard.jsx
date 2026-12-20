import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";

import { getComplaints } from "@/services/complaintService";

import Navbar from "@/components/layout/Navbar";
import ComplaintCard from "@/components/ui/ComplaintCard";

function CitizenDashboard() {

    const { user } = useAuth();

    const [complaints, setComplaints] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (user?.id) {

            loadComplaints();

        }

    }, [user]);

    const loadComplaints = async () => {

        try {

            setLoading(true);

            // Backend already supports citizen filter
            const res = await getComplaints({

                citizen: user.id,

            });

            setComplaints(res.complaints || []);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);

        }

    };

    const total = complaints.length;

    const pending = complaints.filter(
        c => c.status === "Pending"
    ).length;

    const assigned = complaints.filter(
        c => c.status === "Assigned"
    ).length;

    const progress = complaints.filter(
        c => c.status === "In Progress"
    ).length;

    const resolved = complaints.filter(
        c => c.status === "Resolved"
    ).length;

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100">

                <div className="max-w-7xl mx-auto p-8">

                    {/* Header */}

                    <div className="flex justify-between items-center mb-10">

                        <div>

                            <h1 className="text-4xl font-bold">

                                Welcome,

                                {" "}

                                {user?.name}

                            </h1>

                            <p className="text-gray-500 mt-2">

                                Citizen Dashboard

                            </p>

                        </div>

                        <Link

                            to="/complaint/register"

                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"

                        >

                            + Register Complaint

                        </Link>

                    </div>

                    {/* Statistics */}

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mb-10">

                        <div
                            className="
        bg-white
       
        rounded-xl
        shadow-lg
        border
        border-gray-200
       
        transition-colors
    "
                        >

                            <h3>Total</h3>

                            <p className="text-4xl font-bold">

                                {total}

                            </p>

                        </div>

                        <div className="bg-yellow-100 rounded-xl shadow p-6">

                            <h3>Pending</h3>

                            <p className="text-4xl font-bold">

                                {pending}

                            </p>

                        </div>

                        <div className="bg-purple-100 rounded-xl shadow p-6">

                            <h3>Assigned</h3>

                            <p className="text-4xl font-bold">

                                {assigned}

                            </p>

                        </div>

                        <div className="bg-blue-100 rounded-xl shadow p-6">

                            <h3>In Progress</h3>

                            <p className="text-4xl font-bold">

                                {progress}

                            </p>

                        </div>

                        <div className="bg-green-100 rounded-xl shadow p-6">

                            <h3>Resolved</h3>

                            <p className="text-4xl font-bold">

                                {resolved}

                            </p>

                        </div>

                    </div>

                    {/* Complaint List */}

                    <div>

                        <h2 className="text-2xl font-bold mb-6">

                            My Complaints

                        </h2>

                        {

                            loading

                                ?

                                <div className="text-center py-10">

                                    Loading...

                                </div>

                                :

                                complaints.length === 0

                                    ?

                                    <div className="bg-white rounded-xl shadow p-10 text-center">

                                        No complaints registered yet.

                                    </div>

                                    :

                                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                                        {

                                            complaints.map(

                                                complaint => (

                                                    <ComplaintCard

                                                        key={complaint._id}

                                                        complaint={complaint}

                                                    />

                                                )

                                            )

                                        }

                                    </div>

                        }

                    </div>

                </div>

            </div>

        </>

    );

}

export default CitizenDashboard;