import { motion } from "framer-motion";
import {
    FaUserPlus,
    FaMicrophone,
    FaRobot,
    FaBuilding,
    FaCheckCircle,
} from "react-icons/fa";

const steps = [
    {
        icon: <FaUserPlus className="text-5xl text-blue-600" />,
        title: "Register Complaint",
        description: "Create an account and register your complaint online.",
    },
    {
        icon: <FaMicrophone className="text-5xl text-green-600" />,
        title: "Speak or Type",
        description: "Use voice recognition or type your complaint.",
    },
    {
        icon: <FaRobot className="text-5xl text-purple-600" />,
        title: "AI Analysis",
        description: "Gemini AI identifies the department and priority automatically.",
    },
    {
        icon: <FaBuilding className="text-5xl text-orange-500" />,
        title: "Department Action",
        description: "The concerned department receives and processes the complaint.",
    },
    {
        icon: <FaCheckCircle className="text-5xl text-green-700" />,
        title: "Issue Resolved",
        description: "Track progress until your complaint is successfully resolved.",
    },
];

function HowItWorks() {
    return (
        <section className="py-20 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-5xl font-bold text-center mb-16">
                    How GramVoice AI Works
                </h2>

                <div className="grid md:grid-cols-5 gap-8">

                    {steps.map((step, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.2,
                            }}
                            viewport={{ once: true }}
                            className="text-center"
                        >

                            <div className="flex justify-center mb-6">
                                {step.icon}
                            </div>

                            <h3 className="text-xl font-bold mb-3">
                                {index + 1}. {step.title}
                            </h3>

                            <p className="text-gray-600">
                                {step.description}
                            </p>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default HowItWorks;