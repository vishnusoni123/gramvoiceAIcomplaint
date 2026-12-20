import { motion } from "framer-motion";
import {
    FaMicrophone,
    FaRobot,
    FaImage,
    FaChartLine,
    FaBell,
    FaMapMarkedAlt,
} from "react-icons/fa";

const features = [
    {
        icon: <FaMicrophone className="text-4xl text-blue-600" />,
        title: "Voice Complaint",
        description: "Citizens can register complaints by speaking in Hindi or English.",
    },
    {
        icon: <FaRobot className="text-4xl text-green-600" />,
        title: "AI Classification",
        description: "Gemini AI automatically identifies department and priority.",
    },
    {
        icon: <FaImage className="text-4xl text-pink-600" />,
        title: "Image Upload",
        description: "Upload evidence with every complaint.",
    },
    {
        icon: <FaChartLine className="text-4xl text-orange-500" />,
        title: "Analytics",
        description: "Live dashboard with complaint statistics.",
    },
    {
        icon: <FaBell className="text-4xl text-red-600" />,
        title: "Real-time Tracking",
        description: "Track complaint status instantly.",
    },
    {
        icon: <FaMapMarkedAlt className="text-4xl text-cyan-600" />,
        title: "Smart Maps",
        description: "View complaints on an interactive map.",
    },
];

function Features() {
    return (
        <section
            id="features"
            className="py-20 bg-gray-100"
        >
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-5xl font-bold text-center mb-14">
                    Why Choose GramVoice AI?
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {features.map((feature, index) => (

                        <motion.div
                            key={index}
                            whileHover={{
                                y: -10,
                                scale: 1.03,
                            }}
                            className="bg-white rounded-2xl shadow-lg p-8 text-center"
                        >

                            <div className="flex justify-center mb-5">
                                {feature.icon}
                            </div>

                            <h3 className="text-2xl font-bold mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600">
                                {feature.description}
                            </p>

                        </motion.div>

                    ))}

                </div>

            </div>
        </section>
    );
}

export default Features;