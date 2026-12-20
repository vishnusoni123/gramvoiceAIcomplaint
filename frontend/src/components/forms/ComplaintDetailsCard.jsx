import { motion } from "framer-motion";
import {
    FileText,
    FolderOpen,
    Type,
    AlignLeft,
    MapPin,
} from "lucide-react";

function ComplaintDetailsCard({
    formData,
    handleChange,
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-white border border-slate-200 shadow-lg p-8"
        >
            <div className="flex items-center gap-3 mb-8">
                <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <FileText className="text-blue-600" size={22} />
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        Complaint Details
                    </h2>

                    <p className="text-slate-500">
                        Enter complete complaint information.
                    </p>
                </div>
            </div>

            <div className="space-y-6">

                {/* Category */}

                <div>
                    <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                        <FolderOpen size={18} />
                        Category
                    </label>

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Water">Water Supply</option>
                        <option value="Electricity">Electricity</option>
                        <option value="Road">Road</option>
                        <option value="Sanitation">Sanitation</option>
                        <option value="Health">Health</option>
                        <option value="Others">Others</option>
                    </select>
                </div>

                {/* Title */}

                <div>
                    <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                        <Type size={18} />
                        Complaint Title
                    </label>

                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter complaint title..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>

                {/* Village */}

                <div>
                    <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                        <MapPin size={18} />
                        Village / City
                    </label>

                    <input
                        type="text"
                        name="village"
                        value={formData.village}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>

                {/* Description */}

                <div>
                    <label className="flex items-center gap-2 mb-2 font-medium text-slate-700">
                        <AlignLeft size={18} />
                        Description
                    </label>

                    <textarea
                        rows={6}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your complaint..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 resize-none focus:ring-2 focus:ring-blue-500 outline-none"
                        required
                    />
                </div>

            </div>
        </motion.div>
    );
}

export default ComplaintDetailsCard;