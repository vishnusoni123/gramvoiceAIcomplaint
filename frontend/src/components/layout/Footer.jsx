import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">

            <div className="max-w-7xl mx-auto px-6 text-center">

                <h2 className="text-3xl font-bold">
                    GramVoice AI
                </h2>

                <p className="mt-3 text-gray-400">
                    AI Powered Smart Complaint Management System
                </p>

                <div className="flex justify-center gap-6 text-2xl mt-6">

                    <FaFacebook />

                    <FaInstagram />

                    <FaLinkedin />

                    <FaGithub />

                </div>

                <p className="mt-8 text-gray-500">
                    © 2026 GramVoice AI. All Rights Reserved.
                </p>

            </div>

        </footer>
    );
}

export default Footer;