import {
    FaHome,
    FaClipboardList,
    FaUserCircle,
} from "react-icons/fa";

import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import LogoutButton from "../common/LogoutButton";

function Sidebar() {

    const { user } = useAuth();
    const location = useLocation();

    let menus = [];

    if (user?.role === "Admin") {

        menus = [
            {
                title: "Dashboard",
                path: "/admin",
                icon: <FaHome />,
            },
            {
                title: "Complaints",
                path: "/complaints",
                icon: <FaClipboardList />,
            },
            {
                title: "Profile",
                path: "/profile",
                icon: <FaUserCircle />,
            },
        ];

    } else if (user?.role === "Department Staff") {

        menus = [
            {
                title: "Dashboard",
                path: "/staff",
                icon: <FaHome />,
            },
            {
                title: "Complaints",
                path: "/complaints",
                icon: <FaClipboardList />,
            },
            {
                title: "Profile",
                path: "/profile",
                icon: <FaUserCircle />,
            },
        ];

    } else {

        menus = [
            {
                title: "Dashboard",
                path: "/citizen",
                icon: <FaHome />,
            },
            {
                title: "My Complaints",
                path: "/complaints",
                icon: <FaClipboardList />,
            },
            {
                title: "Profile",
                path: "/profile",
                icon: <FaUserCircle />,
            },
        ];

    }

    return (

        <aside className="w-72 bg-white">

            <div className="p-8">

                <h1 className="text-3xl font-bold text-blue-600">
                    GramVoice AI
                </h1>

                <p className="text-gray-500">
                    Smart Governance
                </p>

            </div>

            <nav className="flex-1 px-4">

                {menus.map((menu) => (

                    <Link
                        key={menu.path}
                        to={menu.path}
                        className={`flex items-center gap-4 px-5 py-4 rounded-xl mb-2 transition-all ${
                            location.pathname === menu.path
                                ? "bg-blue-600 text-white"
                                : "text-gray-700"
                        }`}
                    >
                        {menu.icon}
                        {menu.title}
                    </Link>

                ))}

            </nav>

            <div className="p-6">

                <LogoutButton className="w-full" />

            </div>

        </aside>

    );

}

export default Sidebar;