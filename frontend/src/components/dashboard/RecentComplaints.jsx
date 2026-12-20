const complaints = [

    {
        id: 1,
        citizen: "Ramesh",
        department: "Water",
        status: "Pending",
    },

    {
        id: 2,
        citizen: "Suresh",
        department: "Electricity",
        status: "Resolved",
    },

    {
        id: 3,
        citizen: "Mahesh",
        department: "Road",
        status: "Emergency",
    },

];

function RecentComplaints() {

    return (

        <div className="bg-white rounded-2xl shadow-sm p-6">

            <h2 className="text-xl font-bold mb-5">

                Recent Complaints

            </h2>

            <table className="w-full">

                <thead>

                    <tr className="text-left border-b">

                        <th className="py-3">Citizen</th>

                        <th>Department</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        complaints.map((item)=>(

                            <tr
                                key={item.id}
                                className="border-b last:border-none"
                            >

                                <td className="py-4">

                                    {item.citizen}

                                </td>

                                <td>

                                    {item.department}

                                </td>

                                <td>

                                    {item.status}

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default RecentComplaints;