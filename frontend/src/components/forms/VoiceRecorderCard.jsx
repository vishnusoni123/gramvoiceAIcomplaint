import { motion } from "framer-motion";
import {
    Mic,
    MicOff,
    Play,
    Volume2,
} from "lucide-react";

function VoiceRecorderCard({
    isRecording,
    recordingTime,
    audioURL,
    startRecording,
    stopRecording,
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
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

                <div className="h-12 w-12 rounded-xl bg-red-100 flex items-center justify-center">

                    <Mic className="text-red-600" size={22} />

                </div>

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        Voice Complaint
                    </h2>

                    <p className="text-slate-500">
                        Record your complaint instead of typing.
                    </p>

                </div>

            </div>

            {/* Status */}

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6">

                <div className="flex justify-between items-center">

                    <div>

                        <p className="font-semibold text-slate-800">
                            Recording Status
                        </p>

                        <p className="text-slate-500 text-sm">

                            {isRecording
                                ? "Recording in progress..."
                                : "Ready to record"}

                        </p>

                    </div>

                    <div
                        className={`
                            h-14
                            w-14
                            rounded-full
                            flex
                            items-center
                            justify-center
                            ${
                                isRecording
                                    ? "bg-red-500 animate-pulse"
                                    : "bg-blue-600"
                            }
                        `}
                    >

                        {isRecording ? (
                            <MicOff className="text-white" />
                        ) : (
                            <Mic className="text-white" />
                        )}

                    </div>

                </div>

                {/* Timer */}

                <div className="mt-6 text-center">

                    <p className="text-sm text-slate-500">
                        Recording Time
                    </p>

                    <h1 className="text-4xl font-bold text-slate-900 mt-2">
                        {recordingTime || "00:00"}
                    </h1>

                </div>

                {/* Buttons */}

                <div className="flex gap-4 mt-8">

                    {!isRecording ? (

                        <button
                            onClick={startRecording}
                            className="
                                flex-1
                                bg-red-600
                                hover:bg-red-700
                                text-white
                                rounded-xl
                                py-3
                                font-semibold
                                transition
                            "
                        >
                            Start Recording
                        </button>

                    ) : (

                        <button
                            onClick={stopRecording}
                            className="
                                flex-1
                                bg-slate-800
                                hover:bg-black
                                text-white
                                rounded-xl
                                py-3
                                font-semibold
                                transition
                            "
                        >
                            Stop Recording
                        </button>

                    )}

                </div>

            </div>

            {/* Audio Preview */}

            {audioURL && (

                <div className="mt-8 rounded-2xl border border-slate-200 p-5">

                    <div className="flex items-center gap-2 mb-4">

                        <Volume2 className="text-green-600" />

                        <h3 className="font-semibold text-slate-800">
                            Recorded Audio
                        </h3>

                    </div>

                    <audio
                        controls
                        src={audioURL}
                        className="w-full"
                    />

                </div>

            )}

            {/* Tips */}

            <div className="mt-6 rounded-xl bg-blue-50 p-4">

                <div className="flex gap-3">

                    <Play
                        size={20}
                        className="text-blue-600 mt-1"
                    />

                    <p className="text-sm text-slate-600">
                        Speak clearly and describe the issue,
                        location and any important details.
                    </p>

                </div>

            </div>

        </motion.div>
    );
}

export default VoiceRecorderCard;