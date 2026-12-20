import { useEffect, useState } from "react";
import DashboardCard from "./DashboardCards";

import {

    FaClipboardList,

    FaClock,

    FaTasks,

    FaSpinner,

    FaCheckCircle,

    FaTimesCircle,

} from "react-icons/fa";

import { getComplaints } from "@/services/complaintService";

function AdminStats() {

    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        assigned: 0,
        progress: 0,
        resolved: 0,
        rejected: 0,
    });

    useEffect(() => {

        loadStats();

    }, []);

    const loadStats = async () => {

        try {

            const res = await getComplaints();

            const complaints = res.complaints || [];

            setStats({

                total: complaints.length,

                pending: complaints.filter(
                    c => c.status === "Pending"
                ).length,

                assigned: complaints.filter(
                    c => c.status === "Assigned"
                ).length,

                progress: complaints.filter(
                    c => c.status === "In Progress"
                ).length,

                resolved: complaints.filter(
                    c => c.status === "Resolved"
                ).length,

                rejected: complaints.filter(
                    c => c.status === "Rejected"
                ).length,

            });

        } catch (err) {

            console.log(err);

        }

    };

    const Card = ({ title, value, color }) => (

        <div className={`${color} rounded-xl shadow-lg p-6`}>

            <h3 className="text-lg font-semibold">

                {title}

            </h3>

            <p className="text-4xl font-bold mt-3">

                {value}

            </p>

        </div>

    );

    return (

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">

            <DashboardCard

                title="Total"

                value={stats.total}

                color="bg-white"

                icon={<FaClipboardList />}

            />

            <DashboardCard

                title="Pending"

                value={stats.pending}

                color="bg-yellow-100"

                textColor="text-yellow-700"

                icon={<FaClock />}

            />

            <DashboardCard

                title="Assigned"

                value={stats.assigned}

                color="bg-purple-100"

                textColor="text-purple-700"

                icon={<FaTasks />}

            />

            <DashboardCard

                title="In Progress"

                value={stats.progress}

                color="bg-blue-100"

                textColor="text-blue-700"

                icon={<FaSpinner />}

            />

            <DashboardCard

                title="Resolved"

                value={stats.resolved}

                color="bg-green-100"

                textColor="text-green-700"

                icon={<FaCheckCircle />}

            />

            <DashboardCard

                title="Rejected"

                value={stats.rejected}

                color="bg-red-100"

                textColor="text-red-700"

                icon={<FaTimesCircle />}

            />

        </div>

    );

}

export default AdminStats;