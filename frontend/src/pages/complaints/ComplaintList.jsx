import { useEffect, useState } from "react";
import { getComplaints } from "@/services/complaintService";
import ComplaintCard from "@/components/ui/ComplaintCard";

function ComplaintList() {

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchComplaints();

    }, []);

    const fetchComplaints = async () => {

        try {

            const res = await getComplaints();

            setComplaints(res.complaints);

        } catch (error) {

            console.log(error);

            alert("Unable to load complaints");

        } finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="min-h-screen flex justify-center items-center text-2xl font-bold">

                Loading Complaints...

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-gray-100 py-10">

            <div className="max-w-7xl mx-auto px-5">

                <h1 className="text-4xl font-bold mb-10">

                    All Complaints

                </h1>

                {
                    complaints.length === 0
                        ?

                        <div className="bg-white rounded-xl shadow p-10 text-center">

                            No complaints found.

                        </div>

                        :

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                            {

                                complaints.map((complaint) => (

                                    <ComplaintCard
                                        key={complaint._id}
                                        complaint={complaint}
                                    />

                                ))

                            }

                        </div>

                }

            </div>

        </div>

    );

}

export default ComplaintList;