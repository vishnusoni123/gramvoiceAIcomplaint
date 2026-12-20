import { useEffect, useState } from "react";

import {
    getComplaints,
    updateComplaintStatus,
    assignComplaint,
} from "@/services/complaintService";

import { getAllStaff } from "@/services/userService";
import { Link } from "react-router-dom";
import SearchBar from "@/components/common/SearchBar";
import Badge from "@/components/common/Badge";
import Loader from "@/components/common/Loader";
import EmptyState from "@/components/common/EmptyState";
import Button from "@/components/ui/Button";

import {

    STATUS,

    STATUS_LIST,

} from "@/constants/status";

function ComplaintManagement() {

    const [complaints, setComplaints] = useState([]);

    const [staff, setStaff] = useState([]);

    const [loading, setLoading] = useState(true);

    const [selectedStaff, setSelectedStaff] = useState({});

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadComplaints();

        loadStaff();

    }, []);

    const loadComplaints = async () => {

        try {

            const res = await getComplaints();
            console.log("Complaints API Response:", res);
            console.log("Complaints:", res.complaints);

            setComplaints(res.complaints || []);

        } catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const loadStaff = async () => {

        try {

            const res = await getAllStaff();

            setStaff(res.users || []);

        }

        catch (error) {

            console.log(error);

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

    const handleAssign = async (complaintId) => {

        const staffId = selectedStaff[complaintId];

        if (!staffId) {

            return alert("Please select staff.");

        }

        try {

            await assignComplaint(

                complaintId,

                staffId

            );

            alert("Complaint Assigned Successfully");

            loadComplaints();

        }

        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Unable to assign complaint"

            );

        }

    };

    const filtered = complaints.filter((item) => {

        return (

            item.title?.toLowerCase().includes(search.toLowerCase()) ||

            item.description?.toLowerCase().includes(search.toLowerCase()) ||

            item.village?.toLowerCase().includes(search.toLowerCase()) ||

            item.department?.toLowerCase().includes(search.toLowerCase())

        );

    });

    return (

        <div className="bg-white rounded-xl shadow-lg p-6">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">

                    Complaint Management

                </h2>

                <SearchBar

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                    placeholder="Search Complaint..."

                />

            </div>

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">

                        <tr>

                            <th className="p-3 text-left">Title</th>

                            <th className="p-3 text-left">Citizen</th>

                            <th className="p-3 text-left">Village</th>

                            <th className="p-3 text-left">Department</th>

                            <th className="p-3 text-left">Priority</th>

                            <th className="p-3 text-left">Assigned Staff</th>

                            <th className="p-3 text-left">Assign</th>

                            <th className="p-3 text-left">Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            loading ?

                                (

                                    <tr>

                                        <td

                                            colSpan="8"

                                            className="text-center p-10"

                                        >

                                            <Loader />

                                        </td>

                                    </tr>

                                )

                                :

                                filtered.length === 0 ?

                                    (

                                        <tr>

                                            <td

                                                colSpan="8"

                                                className="text-center p-10"

                                            >

                                                <EmptyState
                                                    message="No complaints found."
                                                />

                                            </td>

                                        </tr>

                                    )

                                    :

                                    filtered.map((item) => (

                                        <tr

                                            key={item._id}

                                            className="
border-b
hover:bg-blue-50
transition
duration-200
"

                                        >

                                            <td className="p-3">

                                                {item.title}

                                            </td>

                                            <td className="p-3">

                                                {item.citizen?.name}

                                            </td>

                                            <td className="p-3">

                                                {item.village}

                                            </td>

                                            <td className="p-3">

                                                {item.department}

                                            </td>

                                            <td className="p-3">

                                                <Badge text={item.priority} />

                                            </td>

                                            <td className="p-3">

                                                {

                                                    item.assignedTo ?

                                                        (

                                                            <span className="text-green-600 font-semibold">

                                                                {item.assignedTo.name}

                                                            </span>

                                                        )

                                                        :

                                                        (

                                                            <span className="text-red-500">

                                                                Not Assigned

                                                            </span>

                                                        )

                                                }

                                            </td>

                                            <td className="p-3">

                                                <div className="flex gap-2">

                                                    <Link
                                                        to={`/complaints/${item._id}`}
                                                        className="bg-blue-600 text-white px-3 py-2 rounded mr-2"
                                                    >
                                                        View
                                                    </Link>

                                                    <select

                                                        className="border rounded-lg p-2"

                                                        value={

                                                            selectedStaff[item._id] ||

                                                            ""

                                                        }

                                                        onChange={(e) =>

                                                            setSelectedStaff({

                                                                ...selectedStaff,

                                                                [item._id]:

                                                                    e.target.value,

                                                            })

                                                        }

                                                    >

                                                        <option value="">

                                                            Select Staff

                                                        </option>

                                                        {

                                                            staff.map((member) => (

                                                                <option

                                                                    key={member._id}

                                                                    value={member._id}

                                                                >

                                                                    {member.name}

                                                                </option>

                                                            ))

                                                        }

                                                    </select>

                                                    <button

                                                        onClick={() =>

                                                            handleAssign(item._id)

                                                        }

                                                        className="bg-blue-600 text-white px-3 rounded-lg hover:bg-blue-700"

                                                    >

                                                        Assign

                                                    </button>

                                                </div>

                                            </td>

                                            <td className="p-3">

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

                                                        STATUS_LIST.map((status) => (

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

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default ComplaintManagement;