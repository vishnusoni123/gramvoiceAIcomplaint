import { useState } from "react";
import { registerStaff } from "@/services/userService";

function RegisterStaffModal({ onClose }) {

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({

        name: "",

        email: "",

        phone: "",

        password: "",

        department: "",

    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value,

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await registerStaff({

                ...form,

                role: "Department Staff",

            });

            alert("Staff Registered Successfully");

            onClose();

        } catch (err) {

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Unable to register staff"

            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold">

                        Register Staff

                    </h2>

                    <button

                        onClick={onClose}

                        className="text-xl"

                    >

                        ✕

                    </button>

                </div>

                <form

                    onSubmit={handleSubmit}

                    className="space-y-4"

                >

                    <input

                        type="text"

                        name="name"

                        placeholder="Full Name"

                        className="w-full border rounded-lg p-3"

                        onChange={handleChange}

                        required

                    />

                    <input

                        type="email"

                        name="email"

                        placeholder="Email"

                        className="w-full border rounded-lg p-3"

                        onChange={handleChange}

                        required

                    />

                    <input

                        type="text"

                        name="phone"

                        placeholder="Phone"

                        className="w-full border rounded-lg p-3"

                        onChange={handleChange}

                        required

                    />

                    <input

                        type="password"

                        name="password"

                        placeholder="Password"

                        className="w-full border rounded-lg p-3"

                        onChange={handleChange}

                        required

                    />

                    <select

                        name="department"

                        className="w-full border rounded-lg p-3"

                        onChange={handleChange}

                        required

                    >

                        <option value="">

                            Select Department

                        </option>

                        <option>

                            Water

                        </option>

                        <option>

                            Electricity

                        </option>

                        <option>

                            Roads

                        </option>

                        <option>

                            Sanitation

                        </option>

                        <option>

                            Health

                        </option>

                        <option>

                            Agriculture

                        </option>

                        <option>

                            Education

                        </option>

                        <option>

                            General

                        </option>

                    </select>

                    <button

                        type="submit"

                        disabled={loading}

                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"

                    >

                        {

                            loading

                            ?

                            "Registering..."

                            :

                            "Register Staff"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default RegisterStaffModal;