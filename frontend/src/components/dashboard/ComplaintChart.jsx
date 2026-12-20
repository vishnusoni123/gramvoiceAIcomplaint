import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

const data = [

    { month: "Jan", complaints: 40 },

    { month: "Feb", complaints: 65 },

    { month: "Mar", complaints: 32 },

    { month: "Apr", complaints: 80 },

    { month: "May", complaints: 52 },

    { month: "Jun", complaints: 71 },

];

function ComplaintChart() {

    return (

        <div className="bg-white rounded-2xl shadow-sm p-6">

            <h2 className="text-xl font-bold mb-6">

                Complaint Analytics

            </h2>

            <ResponsiveContainer
                width="100%"
                height={320}
            >

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="month" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="complaints"
                        radius={[8, 8, 0, 0]}
                        fill="#2563eb"
                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default ComplaintChart;