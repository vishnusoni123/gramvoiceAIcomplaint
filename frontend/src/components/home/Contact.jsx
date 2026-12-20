import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
    return (
        <section
            id="contact"
            className="py-20 bg-slate-100"
        >
            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-5xl font-bold text-center mb-12">
                    Contact Us
                </h2>

                <div className="grid md:grid-cols-2 gap-10">

                    {/* Left */}

                    <div className="space-y-6">

                        <div className="flex items-center gap-4">

                            <FaPhoneAlt className="text-blue-600 text-2xl"/>

                            <div>

                                <h3 className="font-bold">
                                    Phone
                                </h3>

                                <p>+91 9876543210</p>

                            </div>

                        </div>

                        <div className="flex items-center gap-4">

                            <FaEnvelope className="text-green-600 text-2xl"/>

                            <div>

                                <h3 className="font-bold">
                                    Email
                                </h3>

                                <p>support@gramvoice.ai</p>

                            </div>

                        </div>

                        <div className="flex items-center gap-4">

                            <FaMapMarkerAlt className="text-red-600 text-2xl"/>

                            <div>

                                <h3 className="font-bold">
                                    Office
                                </h3>

                                <p>Bhopal, Madhya Pradesh</p>

                            </div>

                        </div>

                    </div>

                    {/* Right */}

                    <form className="space-y-5">

                        <input
                            className="w-full border p-4 rounded-xl"
                            placeholder="Name"
                        />

                        <input
                            className="w-full border p-4 rounded-xl"
                            placeholder="Email"
                        />

                        <textarea
                            rows="5"
                            className="w-full border p-4 rounded-xl"
                            placeholder="Message"
                        />

                        <button
                            className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
                        >
                            Send Message
                        </button>

                    </form>

                </div>

            </div>

        </section>
    );
}

export default Contact;