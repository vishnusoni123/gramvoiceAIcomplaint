import { motion } from "framer-motion";
import {
    ClipboardCheck,
    CheckCircle2,
    Circle,
    FileText,
    Mic,
    Image,
    MapPin,
    Building2,
} from "lucide-react";

function ComplaintSummaryCard({
    category,
    title,
    description,
    images,
    audioURL,
    latitude,
    longitude,
    department,
}) {
    const checklist = [
        {
            label: "Category Selected",
            done: !!category,
            icon: FileText,
        },
        {
            label: "Complaint Title",
            done: !!title,
            icon: ClipboardCheck,
        },
        {
            label: "Description Added",
            done: !!description,
            icon: FileText,
        },
        {
            label: "Voice Recording",
            done: !!audioURL,
            icon: Mic,
        },
        {
            label: "Images Uploaded",
            done: images?.length > 0,
            icon: Image,
        },
        {
            label: "Location Detected",
            done: !!latitude && !!longitude,
            icon: MapPin,
        },
        {
            label: "Department Assigned",
            done: !!department,
            icon: Building2,
        },
    ];

    const completed = checklist.filter(item => item.done).length;
    const progress = Math.round((completed / checklist.length) * 100);

    return (
        <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="
                bg-white
                rounded-3xl
                border
                border-slate-200
                shadow-lg
                p-8
            "
        >
            {/* Header */}

            <div className="flex items-center gap-3 mb-6">

                <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">

                    <ClipboardCheck
                        className="text-green-600"
                        size={22}
                    />

                </div>

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        Review Complaint
                    </h2>

                    <p className="text-slate-500">
                        Verify everything before submitting.
                    </p>

                </div>

            </div>

            {/* Progress */}

            <div className="mb-8">

                <div className="flex justify-between mb-2">

                    <span className="font-medium text-slate-700">
                        Completion
                    </span>

                    <span className="font-semibold text-blue-600">
                        {progress}%
                    </span>

                </div>

                <div className="h-3 rounded-full bg-slate-200 overflow-hidden">

                    <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />

                </div>

            </div>

            {/* Checklist */}

            <div className="space-y-4">

                {checklist.map((item, index) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={index}
                            className="
                                flex
                                items-center
                                justify-between
                                rounded-xl
                                border
                                border-slate-200
                                p-4
                            "
                        >

                            <div className="flex items-center gap-3">

                                <Icon
                                    size={20}
                                    className="text-slate-600"
                                />

                                <span className="text-slate-700">
                                    {item.label}
                                </span>

                            </div>

                            {item.done ? (

                                <CheckCircle2
                                    size={22}
                                    className="text-green-600"
                                />

                            ) : (

                                <Circle
                                    size={22}
                                    className="text-slate-400"
                                />

                            )}

                        </div>

                    );

                })}

            </div>

            {/* Footer */}

            <div className="mt-8 rounded-xl bg-blue-50 p-4">

                <p className="text-sm text-slate-600 leading-6">

                    Review all details carefully. Missing information may
                    delay complaint processing. Once submitted, your complaint
                    will be forwarded to the appropriate department.

                </p>

            </div>

        </motion.div>
    );
}

export default ComplaintSummaryCard;