import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "@/context/AuthContext";
import { createComplaint } from "@/services/complaintService";

import ComplaintHeader from "./ComplaintHeader";
import ComplaintDetailsCard from "./ComplaintDetailsCard";
import ImageUploadCard from "./ImageUploadCard";
import ComplaintSummaryCard from "./ComplaintSummaryCard";
import SubmitButton from "./SubmitButton";

function ComplaintForm() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        village: user?.village || "",
    });

    const [image, setImage] = useState(null);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const data = new FormData();

            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("category", formData.category);
            data.append("village", formData.village);
            data.append("citizen", user.id);

            if (image) {
                data.append("image", image);
            }

            await createComplaint(data);

            alert("Complaint Registered Successfully");

            navigate("/citizen");
        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to register complaint"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">

            <ComplaintHeader />

            <form
                onSubmit={handleSubmit}
                className="mt-8 grid lg:grid-cols-3 gap-8"
            >
                <div className="lg:col-span-2 space-y-8">

                    <ComplaintDetailsCard
                        formData={formData}
                        handleChange={handleChange}
                    />

                    <ImageUploadCard
                        image={image}
                        setImage={setImage}
                    />

                </div>

                <div className="space-y-8">

                    <ComplaintSummaryCard
                        category={formData.category}
                        title={formData.title}
                        description={formData.description}
                        images={image ? [image] : []}
                    />

                    <SubmitButton
                        loading={loading}
                        disabled={false}
                        onClick={handleSubmit}
                    />

                </div>
            </form>
        </div>
    );
}

export default ComplaintForm;