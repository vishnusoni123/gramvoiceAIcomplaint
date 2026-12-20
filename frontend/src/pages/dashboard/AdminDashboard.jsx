import DashboardLayout from "@/components/layout/DashboardLayout";

import StatsGrid from "@/components/dashboard/StatsGrid";
import ComplaintChart from "@/components/dashboard/ComplaintChart";
import RecentComplaints from "@/components/dashboard/RecentComplaints";
import QuickActions from "@/components/dashboard/QuickActions";

function AdminDashboard() {

    return (

        <DashboardLayout>

            <div className="space-y-8">

                {/* Page Header */}

                <div className="flex items-center justify-between">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">

                            Dashboard

                        </h1>

                        <p className="text-slate-500 mt-1">

                            Welcome back! Here's an overview of GramVoice AI.

                        </p>

                    </div>

                    <button
                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            px-6
                            py-3
                            rounded-xl
                            font-medium
                            transition
                        "
                    >
                        Generate Report
                    </button>

                </div>

                {/* Statistics */}

                <StatsGrid />

                {/* Analytics */}

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                    <div className="xl:col-span-2">

                        <ComplaintChart />

                    </div>

                    <QuickActions />

                </div>

                {/* Recent Complaints */}

                <RecentComplaints />

            </div>

        </DashboardLayout>

    );

}

export default AdminDashboard;