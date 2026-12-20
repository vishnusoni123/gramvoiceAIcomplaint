import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import { getComplaintById } from "@/services/complaintService";

function ComplaintDetails() {

    const { id } = useParams();

    const [complaint, setComplaint] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadComplaint();

    }, []);

    const loadComplaint = async () => {

        try {

            const res = await getComplaintById(id);

            setComplaint(res.complaint);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (
            <>
                <Navbar />
                <div className="p-10 text-center">
                    Loading...
                </div>
            </>
        );

    }

    if (!complaint) {

        return (
            <>
                <Navbar />
                <div className="p-10 text-center">
                    Complaint Not Found
                </div>
            </>
        );

    }

    return (

        <>
            <Navbar />

            <div className="bg-gray-100 min-h-screen p-8">

                <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

                    <h1 className="text-3xl font-bold mb-6">
                        {complaint.title}
                    </h1>

                    <div className="grid md:grid-cols-2 gap-6">

                        <div>

                            <div className="bg-gray-50 rounded-xl p-6 shadow">

                                <h2 className="text-xl font-bold mb-5">

                                    Complaint Information

                                </h2>

                                <div className="space-y-4">

                                    <p><strong>Citizen :</strong> {complaint.citizen?.name}</p>

                                    <p><strong>Email :</strong> {complaint.citizen?.email}</p>

                                    <p><strong>Phone :</strong> {complaint.citizen?.phone}</p>

                                    <p><strong>Village :</strong> {complaint.village}</p>

                                    <p><strong>Department :</strong> {complaint.department}</p>

                                    <p>

                                        <strong>Assigned Staff :</strong>

                                        {" "}

                                        {complaint.assignedTo?.name || "Not Assigned"}

                                    </p>

                                </div>

                            </div>

                            <div className="flex items-center gap-2 mt-3">

                                <strong>Priority:</strong>

                                <span
                                    className={`px-3 py-1 rounded-full text-white

${complaint.priority === "High"
                                            ? "bg-red-600"

                                            : complaint.priority === "Medium"
                                                ? "bg-orange-500"

                                                : "bg-green-600"
                                        }`}

                                >

                                    {complaint.priority}

                                </span>

                            </div>

                            <div className="flex items-center gap-2 mt-3">

                                <strong>Status:</strong>

                                <span
                                    className={`px-3 py-1 rounded-full text-white text-sm

        ${complaint.status === "Pending"
                                            ? "bg-yellow-500"

                                            : complaint.status === "Assigned"
                                                ? "bg-purple-600"

                                                : complaint.status === "In Progress"
                                                    ? "bg-blue-600"

                                                    : complaint.status === "Resolved"
                                                        ? "bg-green-600"

                                                        : "bg-red-600"
                                        }`}
                                >

                                    {complaint.status}

                                </span>

                            </div>

                            <p>
                                <strong>Assigned Staff:</strong>{" "}
                                {complaint.assignedTo
                                    ? complaint.assignedTo.name
                                    : "Not Assigned"}
                            </p>

                        </div>

                        <div className="bg-gray-50 rounded-xl shadow p-6">

                            <h2 className="text-xl font-bold mb-4">

                                Complaint Image

                            </h2>

                            {

                                complaint.image ?

                                    <img

                                        src={`http://localhost:8000/uploads/${complaint.image}`}

                                        className="rounded-xl w-full object-cover shadow"

                                    />

                                    :

                                    <div className="text-gray-500">

                                        No Image Uploaded

                                    </div>

                            }

                        </div>

                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">

                        <h2 className="text-2xl font-bold mb-6">

                            Complaint Timeline

                        </h2>

                        <div className="space-y-6">

                            {complaint.history?.map((item, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-4"
                                >

                                    <div className="flex flex-col items-center">

                                        <div className="w-5 h-5 rounded-full bg-blue-600"></div>

                                        {index !== complaint.history.length - 1 && (

                                            <div className="w-1 h-12 bg-gray-300"></div>

                                        )}

                                    </div>

                                    <div>

                                        <h3 className="font-semibold">

                                            {item.status}

                                        </h3>

                                        <p className="text-gray-500 text-sm">

                                            {new Date(item.date).toLocaleString()}

                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    <hr className="my-8" />

                    <h2 className="text-2xl font-semibold mb-3">

                        Description

                    </h2>

                    <div className="bg-gray-50 rounded-xl p-6 shadow">

                        <h2 className="text-xl font-bold mb-4">

                            Complaint Description

                        </h2>

                        <p className="leading-8 text-gray-700">

                            {complaint.description}

                        </p>

                    </div>

                </div>

            </div>

        </>

    );

}

export default ComplaintDetails;