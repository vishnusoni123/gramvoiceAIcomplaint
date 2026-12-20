import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "@/services/api";

function Stats() {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await API.get("/dashboard/stats");
                setStats(res.data.stats);
            } catch (error) {
                console.log(error);
            }
        };

        fetchStats();
    }, []);

    if (!stats) {
        return (
            <section className="py-20 bg-blue-600 text-white text-center">
                <h2 className="text-3xl">Loading Statistics...</h2>
            </section>
        );
    }

    const cards = [
        {
            title: "Total Complaints",
            value: stats.totalComplaints,
            color: "bg-blue-600",
        },
        {
            title: "Water",
            value: stats.water,
            color: "bg-cyan-500",
        },
        {
            title: "Electricity",
            value: stats.electricity,
            color: "bg-yellow-500",
        },
        {
            title: "Roads",
            value: stats.roads,
            color: "bg-gray-700",
        },
        {
            title: "High Priority",
            value: stats.highPriority,
            color: "bg-red-600",
        },
    ];

    return (
        <section className="py-20 bg-slate-100">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-5xl font-bold text-center mb-14">
                    Live Complaint Statistics
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

                    {cards.map((card, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className={`${card.color} text-white rounded-2xl shadow-xl p-8 text-center`}
                        >

                            <h3 className="text-xl font-semibold">
                                {card.title}
                            </h3>

                            <h1 className="text-5xl font-bold mt-4">
                                {card.value}
                            </h1>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Stats;