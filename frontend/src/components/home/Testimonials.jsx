import { motion } from "framer-motion";

const testimonials = [
    {
        name: "Ramesh Patel",
        village: "Sehore",
        feedback:
            "GramVoice AI helped me report a water issue, and it was resolved within 3 days.",
    },
    {
        name: "Sunita Sharma",
        village: "Bhopal",
        feedback:
            "Voice complaint registration is very easy. I didn't need to type anything.",
    },
    {
        name: "Rahul Verma",
        village: "Indore",
        feedback:
            "The AI automatically sent my complaint to the correct department. Amazing experience!",
    },
];

function Testimonials() {
    return (
        <section className="py-20 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-5xl font-bold text-center mb-14">
                    What Citizens Say
                </h2>

                <div className="grid md:grid-cols-3 gap-8">

                    {testimonials.map((item, index) => (

                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.03 }}
                            className="bg-gray-100 rounded-2xl shadow-lg p-8"
                        >

                            <p className="text-gray-600 italic">
                                "{item.feedback}"
                            </p>

                            <div className="mt-6">

                                <h3 className="font-bold text-xl">
                                    {item.name}
                                </h3>

                                <p className="text-blue-600">
                                    {item.village}
                                </p>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Testimonials;