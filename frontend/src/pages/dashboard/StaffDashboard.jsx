import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import { getAssignedComplaints, updateComplaintStatus } from "@/services/complaintService";

import {

    STATUS,

    STATUS_LIST,

} from "@/constants/status";

function StaffDashboard() {

    const { user } = useAuth();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {

        if (user?.department) {

            loadComplaints();

        }

    }, [user]);

    const loadComplaints = async () => {

        try {

            setLoading(true);

            const res = await getAssignedComplaints();

            setComplaints(res.complaints || []);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const changeStatus = async (id, status) => {

        try {

            await updateComplaintStatus(id, status);

            loadComplaints();

        }

        catch (error) {

            alert("Unable to update status");

        }

    };

    const filtered = complaints.filter((item) =>

        item.title?.toLowerCase().includes(search.toLowerCase()) ||

        item.description?.toLowerCase().includes(search.toLowerCase()) ||

        item.village?.toLowerCase().includes(search.toLowerCase())

    );

    const pending = complaints.filter(
        c => c.status === STATUS.PENDING
    ).length;

    const assigned = complaints.filter(
        c => c.status === STATUS.ASSIGNED
    ).length;

    const progress = complaints.filter(
        c => c.status === STATUS.IN_PROGRESS
    ).length;

    const resolved = complaints.filter(
        c => c.status === STATUS.RESOLVED
    ).length;

    const rejected = complaints.filter(
        c => c.status === STATUS.REJECTED
    ).length;

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100">

                <div className="max-w-7xl mx-auto">

                    <h1 className="text-4xl font-bold text-gray-900">

                        Staff Dashboard

                    </h1>

                    {/* Statistics */}

                    <div className="grid md:grid-cols-4 gap-6 mb-8">

                        <div className="bg-yellow-100 p-6 rounded-xl shadow">

                            <h2>Pending</h2>

                            <p className="text-4xl font-bold">

                                {pending}

                            </p>

                        </div>

                        <div className="bg-purple-100 p-6 rounded-xl shadow">

                            <h2>Assigned</h2>

                            <p className="text-4xl font-bold">

                                {assigned}

                            </p>

                        </div>

                        <div className="bg-blue-100 p-6 rounded-xl shadow">

                            <h2>In Progress</h2>

                            <p className="text-4xl font-bold">

                                {progress}

                            </p>

                        </div>

                        <div className="bg-green-100 p-6 rounded-xl shadow">

                            <h2>Resolved</h2>

                            <p className="text-4xl font-bold">

                                {resolved}

                            </p>

                        </div>

                    </div>

                    {/* Search */}

                    <input

                        className="w-full border rounded-lg p-3 mb-6"

                        placeholder="Search complaints..."

                        value={search}

                        onChange={(e) =>

                            setSearch(e.target.value)

                        }

                    />

                    {/* Table */}

                    <div className="overflow-x-auto bg-white rounded-xl shadow">

                        <table className="w-full">

                            <thead className="bg-gray-200">

                                <tr>

                                    <th className="p-4">Title</th>

                                    <th className="p-4">Citizen</th>

                                    <th className="p-4">Village</th>

                                    <th className="p-4">Priority</th>

                                    <th className="p-4">Status</th>

                                    <th className="p-4">Update</th>

                                </tr>

                            </thead>

                            <tbody>

                                {
                                    loading ? (

                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="text-center p-10"
                                            >
                                                Loading...
                                            </td>
                                        </tr>

                                    ) : filtered.length === 0 ? (

                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="text-center p-10"
                                            >
                                                No complaints found.
                                            </td>
                                        </tr>

                                    ) : (

                                        filtered.map((item) => (

                                            <tr
                                                key={item._id}
                                                className="border-b"
                                            >

                                                <td className="p-4">
                                                    {item.title}
                                                </td>

                                                <td className="p-4">
                                                    {item.citizen?.name}
                                                </td>

                                                <td className="p-4">
                                                    {item.village}
                                                </td>

                                                <td className="p-4">
                                                    {item.priority}
                                                </td>

                                                <td className="p-4">
                                                    {item.status}
                                                </td>

                                                <td className="p-4">

                                                    <select
                                                        value={item.status}
                                                        onChange={(e) =>
                                                            changeStatus(
                                                                item._id,
                                                                e.target.value
                                                            )
                                                        }
                                                        className="border rounded-lg p-2"
                                                    >

                                                        {

                                                            STATUS_LIST

                                                                .filter(

                                                                    status => status !== STATUS.PENDING

                                                                )

                                                                .map((status) => (

                                                                    <option

                                                                        key={status}

                                                                        value={status}

                                                                    >

                                                                        {status}

                                                                    </option>

                                                                ))

                                                        }

                                                    </select>

                                                </td>

                                            </tr>

                                        ))

                                    )
                                }

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </>

    );

}

export default StaffDashboard;