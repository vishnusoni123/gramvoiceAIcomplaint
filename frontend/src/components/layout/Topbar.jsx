import { useAuth } from "@/context/AuthContext";


function Topbar() {

    const { user } = useAuth();

    const today = new Date().toLocaleDateString("en-IN", {

        weekday: "long",

        day: "numeric",

        month: "long",

        year: "numeric",

    });

    return (

        <div
            className="
bg-white
dark:bg-slate-900
shadow-md
dark:border-b
dark:border-slate-700
h-20
px-8
flex
items-center
justify-between
transition-colors
duration-300
">

            <div>

                <h1 className="text-2xl font-bold text-gray-800">

                    Welcome,

                    <span className="text-blue-600">

                        {" "}

                        {user?.name}

                    </span>

                </h1>

                <p className="text-gray-500">

                    {today}

                </p>

            </div>

            <div className="flex items-center gap-4">

                

                <div className="text-right">

                    <p className="font-semibold text-gray-800">

                        {user?.role}

                    </p>

                    <p className="text-sm text-gray-500">

                        {user?.department}

                    </p>

                </div>

                <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">

                    {user?.name?.charAt(0)}

                </div>

            </div>

        </div>

    );

}

export default Topbar;