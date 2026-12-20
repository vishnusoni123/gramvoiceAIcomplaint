import { motion } from "framer-motion";
import {
    Bot,
    Building2,
    AlertTriangle,
    BadgeCheck,
    FileText,
    Brain,
} from "lucide-react";

function AIInsightsCard({
    department,
    priority,
    confidence,
    summary,
    loadingAI,
}) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="
                rounded-3xl
                bg-white
                border
                border-slate-200
                shadow-lg
                p-8
            "
        >
            {/* Header */}

            <div className="flex items-center gap-3 mb-8">

                <div className="h-12 w-12 rounded-xl bg-violet-100 flex items-center justify-center">

                    <Bot
                        size={22}
                        className="text-violet-600"
                    />

                </div>

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        AI Analysis
                    </h2>

                    <p className="text-slate-500">
                        Automatic complaint insights
                    </p>

                </div>

            </div>

            {loadingAI ? (

                <div className="flex flex-col items-center py-10">

                    <Brain
                        size={42}
                        className="text-blue-600 animate-pulse"
                    />

                    <p className="mt-4 text-slate-600">
                        AI is analyzing your complaint...
                    </p>

                </div>

            ) : (

                <>

                    {/* Department */}

                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 mb-5">

                        <div className="flex items-center gap-2 mb-2">

                            <Building2
                                size={18}
                                className="text-blue-600"
                            />

                            <span className="font-semibold">
                                Department
                            </span>

                        </div>

                        <p className="text-slate-700 font-medium">
                            {department || "Waiting for AI prediction"}
                        </p>

                    </div>

                    {/* Priority */}

                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 mb-5">

                        <div className="flex items-center gap-2 mb-2">

                            <AlertTriangle
                                size={18}
                                className="text-red-500"
                            />

                            <span className="font-semibold">
                                Priority
                            </span>

                        </div>

                        <p className="text-slate-700 font-medium">
                            {priority || "Not predicted"}
                        </p>

                    </div>

                    {/* Confidence */}

                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 mb-5">

                        <div className="flex items-center gap-2 mb-3">

                            <BadgeCheck
                                size={18}
                                className="text-green-600"
                            />

                            <span className="font-semibold">
                                Confidence
                            </span>

                        </div>

                        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">

                            <div
                                className="bg-green-500 h-full rounded-full transition-all duration-500"
                                style={{
                                    width: `${confidence || 0}%`,
                                }}
                            />

                        </div>

                        <p className="mt-2 text-sm text-slate-600">
                            {confidence || 0}% Confidence
                        </p>

                    </div>

                    {/* Summary */}

                    <div className="rounded-2xl bg-blue-50 border border-blue-100 p-5">

                        <div className="flex items-center gap-2 mb-3">

                            <FileText
                                size={18}
                                className="text-blue-600"
                            />

                            <span className="font-semibold">
                                AI Summary
                            </span>

                        </div>

                        <p className="leading-7 text-slate-700">
                            {summary ||
                                "The AI-generated summary will appear here after analyzing the complaint."}
                        </p>

                    </div>

                </>

            )}

        </motion.div>
    );
}

export default AIInsightsCard;