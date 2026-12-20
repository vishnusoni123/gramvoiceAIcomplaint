import { motion } from "framer-motion";
import {
    MapPin,
    Navigation,
    Globe,
    Map,
    LocateFixed,
} from "lucide-react";

function LocationCard({
    latitude,
    longitude,
    village,
    district,
    address,
    loadingLocation,
    getCurrentLocation,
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

                <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center">

                    <MapPin
                        size={22}
                        className="text-orange-600"
                    />

                </div>

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        Complaint Location
                    </h2>

                    <p className="text-slate-500">
                        Detect or verify the complaint location.
                    </p>

                </div>

            </div>

            {/* Detect Button */}

            <button
                onClick={getCurrentLocation}
                className="
                    w-full
                    mb-8
                    rounded-xl
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                    py-4
                    font-semibold
                    transition
                    flex
                    items-center
                    justify-center
                    gap-2
                "
            >
                <LocateFixed size={20} />

                {loadingLocation
                    ? "Detecting Location..."
                    : "Detect Current Location"}
            </button>

            {/* Location Grid */}

            <div className="grid md:grid-cols-2 gap-5">

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">

                    <div className="flex items-center gap-2 mb-2">

                        <Navigation
                            size={18}
                            className="text-blue-600"
                        />

                        <span className="font-semibold">
                            Latitude
                        </span>

                    </div>

                    <p className="text-slate-600">
                        {latitude || "--"}
                    </p>

                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">

                    <div className="flex items-center gap-2 mb-2">

                        <Navigation
                            size={18}
                            className="text-red-600"
                        />

                        <span className="font-semibold">
                            Longitude
                        </span>

                    </div>

                    <p className="text-slate-600">
                        {longitude || "--"}
                    </p>

                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">

                    <div className="flex items-center gap-2 mb-2">

                        <Map
                            size={18}
                            className="text-green-600"
                        />

                        <span className="font-semibold">
                            Village
                        </span>

                    </div>

                    <p className="text-slate-600">
                        {village || "Not Available"}
                    </p>

                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">

                    <div className="flex items-center gap-2 mb-2">

                        <Globe
                            size={18}
                            className="text-purple-600"
                        />

                        <span className="font-semibold">
                            District
                        </span>

                    </div>

                    <p className="text-slate-600">
                        {district || "Not Available"}
                    </p>

                </div>

            </div>

            {/* Address */}

            <div className="mt-8 rounded-2xl border border-slate-200 p-5 bg-slate-50">

                <h3 className="font-semibold text-slate-800 mb-3">
                    Complete Address
                </h3>

                <p className="text-slate-600 leading-7">
                    {address || "Location not detected yet."}
                </p>

            </div>

            {/* Tips */}

            <div className="mt-8 rounded-xl bg-blue-50 p-5">

                <h4 className="font-semibold text-blue-700 mb-2">
                    Tips
                </h4>

                <ul className="list-disc ml-5 space-y-2 text-slate-600">

                    <li>Enable GPS for better accuracy.</li>

                    <li>Verify the detected address.</li>

                    <li>Correct location helps faster resolution.</li>

                </ul>

            </div>

        </motion.div>
    );
}

export default LocationCard;