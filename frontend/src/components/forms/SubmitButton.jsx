import { motion } from "framer-motion";
import {
    Send,
    Loader2,
    CheckCircle2,
} from "lucide-react";

function SubmitButton({
    loading,
    disabled,
    onClick,
    success = false,
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <button
                type="submit"
                onClick={onClick}
                disabled={loading || disabled}
                className="
                    w-full
                    h-16
                    rounded-2xl
                    font-semibold
                    text-lg
                    shadow-xl
                    transition-all
                    duration-300
                    flex
                    items-center
                    justify-center
                    gap-3
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                    bg-gradient-to-r
                    from-blue-600
                    via-indigo-600
                    to-purple-600
                    hover:scale-[1.02]
                    hover:shadow-2xl
                    text-white
                "
            >
                {loading ? (
                    <>
                        <Loader2
                            size={22}
                            className="animate-spin"
                        />
                        Submitting Complaint...
                    </>
                ) : success ? (
                    <>
                        <CheckCircle2 size={22} />
                        Complaint Submitted
                    </>
                ) : (
                    <>
                        <Send size={22} />
                        Submit Complaint
                    </>
                )}
            </button>

            {!loading && !success && (
                <p className="text-center text-sm text-slate-500 mt-4">
                    Your complaint will be securely sent to the assigned
                    department for further action.
                </p>
            )}
        </motion.div>
    );
}

export default SubmitButton;