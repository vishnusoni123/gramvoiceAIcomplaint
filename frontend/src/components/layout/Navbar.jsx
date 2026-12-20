import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import Button from "@/components/ui/Button";

function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
            <div className="flex items-center h-16 px-6">

                <Logo />

                <div className="ml-auto flex items-center gap-3">

                    <NavLink to="/">
                        <Button>Home</Button>
                    </NavLink>

                    <NavLink to="/complaints">
                        <Button>Complaint</Button>
                    </NavLink>

                    <NavLink to="/login">
                        <Button>Login</Button>
                    </NavLink>

                    <NavLink to="/register">
                        <Button>Register</Button>
                    </NavLink>

                </div>

            </div>
        </header>
    );
}

export default Navbar;