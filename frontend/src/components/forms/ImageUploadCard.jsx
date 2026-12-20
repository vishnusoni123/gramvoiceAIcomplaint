import { motion } from "framer-motion";
import {
    ImagePlus,
    Upload,
    Trash2,
} from "lucide-react";

function ImageUploadCard({
    images,
    handleImageChange,
    removeImage,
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

                <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <ImagePlus className="text-green-600" size={22} />
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        Upload Images
                    </h2>

                    <p className="text-slate-500">
                        Add photos related to your complaint.
                    </p>
                </div>

            </div>

            {/* Upload Area */}

            <label
                className="
                    block
                    border-2
                    border-dashed
                    border-slate-300
                    rounded-2xl
                    p-10
                    text-center
                    cursor-pointer
                    hover:border-blue-500
                    hover:bg-blue-50
                    transition
                "
            >
                <Upload
                    size={42}
                    className="mx-auto text-blue-600 mb-4"
                />

                <h3 className="font-semibold text-lg text-slate-800">
                    Drag & Drop Images
                </h3>

                <p className="text-slate-500 mt-2">
                    or click here to browse files
                </p>

                <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                />
            </label>

            {/* Preview */}

            {images?.length > 0 && (

                <div className="mt-8">

                    <h3 className="font-semibold text-slate-800 mb-4">
                        Uploaded Images
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

                        {images.map((image, index) => {

                            const src =
                                image instanceof File
                                    ? URL.createObjectURL(image)
                                    : image;

                            return (

                                <div
                                    key={index}
                                    className="
                                        relative
                                        rounded-2xl
                                        overflow-hidden
                                        border
                                        border-slate-200
                                        shadow-md
                                    "
                                >
                                    <img
                                        src={src}
                                        alt={`Preview ${index}`}
                                        className="
                                            w-full
                                            h-40
                                            object-cover
                                        "
                                    />

                                    <button
                                        onClick={() =>
                                            removeImage(index)
                                        }
                                        className="
                                            absolute
                                            top-2
                                            right-2
                                            h-9
                                            w-9
                                            rounded-full
                                            bg-red-600
                                            text-white
                                            flex
                                            items-center
                                            justify-center
                                            hover:bg-red-700
                                            transition
                                        "
                                    >
                                        <Trash2 size={18} />
                                    </button>

                                </div>

                            );
                        })}

                    </div>

                </div>

            )}

            {/* Tips */}

            <div className="mt-8 rounded-xl bg-blue-50 p-5">

                <h4 className="font-semibold text-blue-700 mb-2">
                    Tips
                </h4>

                <ul className="list-disc ml-5 text-slate-600 space-y-1">

                    <li>Upload clear images.</li>

                    <li>Maximum 5 images recommended.</li>

                    <li>Supported: JPG, PNG, JPEG.</li>

                    <li>Keep each image below 5 MB.</li>

                </ul>

            </div>

        </motion.div>
    );
}

export default ImageUploadCard;