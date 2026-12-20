import Navbar from "@/components/layout/Navbar";
import ComplaintForm from "@/components/forms/ComplaintForm";

function ComplaintPage() {

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 py-10 px-4">

                <ComplaintForm />

            </div>

        </>

    );

}

export default ComplaintPage;