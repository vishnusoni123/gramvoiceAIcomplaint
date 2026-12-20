import { Link } from "react-router-dom";

function ComplaintCard({ complaint }) {

    const priorityColor = {
        High: "bg-red-100 text-red-700",
        Medium: "bg-yellow-100 text-yellow-700",
        Low: "bg-green-100 text-green-700",
    };

    const statusColor = {
        Pending: "bg-orange-100 text-orange-700",
        Assigned: "bg-purple-100 text-purple-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Resolved: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700",
    };

    return (

        <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">

            {/* Priority & Status */}

            <div className="flex justify-between items-center mb-5">

                <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        priorityColor[complaint.priority] ||
                        "bg-gray-100 text-gray-700"
                    }`}
                >
                    {complaint.priority}
                </span>

                <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        statusColor[complaint.status] ||
                        "bg-gray-100 text-gray-700"
                    }`}
                >
                    {complaint.status}
                </span>

            </div>

            {/* Title */}

            <h2 className="text-2xl font-bold text-gray-800 mb-3">

                {complaint.title}

            </h2>

            {/* Description */}

            <p className="text-gray-600 line-clamp-3 mb-5">

                {complaint.description}

            </p>

            {/* Details */}

            <div className="space-y-2 text-sm text-gray-700">

                <p>

                    <strong>Citizen:</strong>{" "}

                    {complaint.citizen?.name || "Unknown"}

                </p>

                <p>

                    <strong>Village:</strong>{" "}

                    {complaint.village}

                </p>

                <p>

                    <strong>Category:</strong>{" "}

                    {complaint.category}

                </p>

                <p>

                    <strong>Department:</strong>{" "}

                    {complaint.department}

                </p>

                <p>

                    <strong>Date:</strong>{" "}

                    {new Date(
                        complaint.createdAt
                    ).toLocaleDateString()}

                </p>

            </div>

            {/* Remarks */}

            {

                complaint.remarks && (

                    <div className="mt-5 bg-gray-50 border-l-4 border-blue-500 p-3 rounded">

                        <p className="text-sm">

                            <strong>Remarks:</strong>

                            {" "}

                            {complaint.remarks}

                        </p>

                    </div>

                )

            }

            {/* Button */}

            <div className="mt-6">

                <Link

                    to={`/complaints/${complaint._id}`}

                    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"

                >

                    View Details

                </Link>

            </div>

        </div>

    );

}

export default ComplaintCard;