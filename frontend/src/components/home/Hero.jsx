import { motion } from "framer-motion";
import {
    FaMicrophone,
    FaRobot,
    FaMapMarkedAlt,
} from "react-icons/fa";

function Hero() {
    return (
        <section
            className="
        min-h-screen
        flex
        items-center
        transition-all
        duration-300
      "
        >
            <div className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">

                {/* Left */}

                <motion.div
                    initial={{ x: -80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <span
                        className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-blue-100
              text-blue-700
             
             
              font-semibold
            "
                    >
                        🚀 AI Powered Rural Governance
                    </span>

                    <h1
                        className="
              mt-6
              text-5xl
              lg:text-6xl
              font-extrabold
              leading-tight
              text-slate-900
             
            "
                    >
                        GramVoice AI
                        <br />

                        <span className="text-blue-600">
                            Complaint Management System
                        </span>
                    </h1>

                    <p
                        className="
              mt-6
              text-lg
              leading-8
              text-slate-600
             
              max-w-xl
            "
                    >
                        Register village complaints using voice, AI, location and image
                        analysis. Track complaint status in real-time with a modern,
                        transparent governance platform.
                    </p>
                </motion.div>

                {/* Right */}

                <motion.div
                    initial={{ x: 80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center"
                >
                    <div
                        className="
              w-full
              max-w-md
              rounded-3xl
              border
              shadow-2xl
              p-8
              bg-white
             
              border-slate-200
             
              transition-all
              duration-300
            "
                    >
                        <h2 className="text-2xl font-bold text-slate-900">
                            GramVoice AI
                        </h2>

                        <div className="space-y-8">

                            <div className="flex gap-4">
                                <FaMicrophone className="text-3xl text-blue-600 mt-1" />

                                <div>
                                    <h3 className="font-semibold text-slate-900">
                                        Voice Complaint
                                    </h3>

                                    <p className="text-slate-600">
                                        Speak naturally instead of typing lengthy complaints.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <FaRobot className="text-3xl text-green-600 mt-1" />

                                <div>
                                    <h3 className="font-semibold text-slate-900">
                                        AI Classification
                                    </h3>

                                    <p className="text-slate-600">
                                        AI automatically identifies the responsible department.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <FaMapMarkedAlt className="text-3xl text-red-600 mt-1" />

                                <div>
                                    <h3 className="font-semibold text-slate-900">
                                        Live Tracking
                                    </h3>

                                    <p className="text-slate-600">
                                        Monitor complaint progress until resolution.
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default Hero;