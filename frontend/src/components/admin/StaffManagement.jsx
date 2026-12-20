import { useEffect, useState } from "react";
import RegisterStaffModal from "./RegisterStaffModal";
import { getAllStaff } from "@/services/userService";
import {

    DEPARTMENT_LIST,

} from "@/constants/departments";

function StaffManagement() {

    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {

        loadStaff();

    }, []);

    const loadStaff = async () => {

        try {

            const res = await getAllStaff();

            setStaff(res.users || []);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="bg-white rounded-xl shadow-lg p-6">

            <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold">

                    Staff Management

                </h2>

                <button

                    onClick={() => setShowModal(true)}

                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"

                >

                    + Register Staff

                </button>

            </div>

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-gray-100">

                        <tr>

                            <th className="p-3 text-left">

                                Name

                            </th>

                            <th className="p-3 text-left">

                                Email

                            </th>

                            <th className="p-3 text-left">

                                Phone

                            </th>

                            <th className="p-3 text-left">

                                Department

                            </th>

                            <th className="p-3 text-left">

                                Role

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            loading ?

                            (

                                <tr>

                                    <td

                                        colSpan="5"

                                        className="text-center p-8"

                                    >

                                        Loading...

                                    </td>

                                </tr>

                            )

                            :

                            staff.length === 0 ?

                            (

                                <tr>

                                    <td

                                        colSpan="5"

                                        className="text-center p-8"

                                    >

                                        No Staff Found

                                    </td>

                                </tr>

                            )

                            :

                            staff.map((user)=>(

                                <tr

                                    key={user._id}

                                    className="border-b hover:bg-gray-50"

                                >

                                    <td className="p-3">

                                        {user.name}

                                    </td>

                                    <td className="p-3">

                                        {user.email}

                                    </td>

                                    <td className="p-3">

                                        {user.phone}

                                    </td>

                                    <td className="p-3">

                                        {user.department}

                                    </td>

                                    <td className="p-3">

                                        {user.role}

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {

                showModal &&

                <RegisterStaffModal

                    onClose={() => {

                        setShowModal(false);

                        loadStaff();

                    }}

                />

            }

        </div>

    );

}

export default StaffManagement;