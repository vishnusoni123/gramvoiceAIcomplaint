import { motion } from "framer-motion";
import {
    FileText,
    Sparkles,
    ShieldCheck,
} from "lucide-react";

function ComplaintHeader() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="
                mb-8
                rounded-3xl
                bg-gradient-to-r
                from-blue-600
                via-indigo-600
                to-purple-600
                p-8
                text-white
                shadow-xl
            "
        >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* Left */}

                <div>

                    <div className="flex items-center gap-3">

                        <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">

                            <FileText size={28} />

                        </div>

                        <div>

                            <h1 className="text-4xl font-bold">
                                Register Complaint
                            </h1>

                            <p className="mt-2 text-blue-100 text-lg">
                                Submit complaints using AI, voice, image,
                                and location support.
                            </p>

                        </div>

                    </div>

                </div>

                {/* Right */}

                <div className="flex flex-wrap gap-4">

                    <div className="rounded-2xl bg-white/15 backdrop-blur-md px-5 py-4 min-w-[170px]">

                        <div className="flex items-center gap-2">

                            <Sparkles size={20} />

                            <span className="font-semibold">
                                AI Assisted
                            </span>

                        </div>

                        <p className="text-sm mt-2 text-blue-100">
                            Automatic complaint classification.
                        </p>

                    </div>

                    <div className="rounded-2xl bg-white/15 backdrop-blur-md px-5 py-4 min-w-[170px]">

                        <div className="flex items-center gap-2">

                            <ShieldCheck size={20} />

                            <span className="font-semibold">
                                Secure
                            </span>

                        </div>

                        <p className="text-sm mt-2 text-blue-100">
                            Your complaint data is protected.
                        </p>

                    </div>

                </div>

            </div>

            {/* Progress */}

            <div className="mt-8">

                <div className="flex justify-between text-sm mb-2">

                    <span>Registration Progress</span>

                    <span>Step 1 of 5</span>

                </div>

                <div className="h-3 bg-white/20 rounded-full overflow-hidden">

                    <div
                        className="
                            h-full
                            w-1/5
                            rounded-full
                            bg-yellow-300
                        "
                    />

                </div>

            </div>

        </motion.div>
    );
}

export default ComplaintHeader;