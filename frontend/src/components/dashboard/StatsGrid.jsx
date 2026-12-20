import { useEffect, useState } from "react";

import {

    ClipboardList,

    AlertTriangle,

    CheckCircle2,

    Clock3,

} from "lucide-react";

import StatCard from "@/components/ui/StatCard";

import { getDashboardStats } from "@/services/dashboardService";

function StatsGrid() {

    const [stats,setStats]=useState(null);

    useEffect(()=>{

        loadStats();

    },[]);

    async function loadStats(){

        try{

            const data=await getDashboardStats();

            setStats(data);

        }

        catch(err){

            console.log(err);

        }

    }

    if(!stats){

        return(

            <p>

                Loading Dashboard...

            </p>

        );

    }

    return(

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

            <StatCard

                title="Total"

                value={stats.totalComplaints}

                icon={<ClipboardList size={28}/>}

            />

            <StatCard

                title="Pending"

                value={stats.pendingComplaints}

                icon={<Clock3 size={28}/>}

            />

            <StatCard

                title="Resolved"

                value={stats.resolvedComplaints}

                icon={<CheckCircle2 size={28}/>}

            />

            <StatCard

                title="Emergency"

                value={stats.highPriority}

                icon={<AlertTriangle size={28}/>}

            />

        </div>

    );

}

export default StatsGrid;