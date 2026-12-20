import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

import { useAuth } from "@/context/AuthContext";

function Home() {

    const { user } = useAuth();

    return (
        <>
            <Navbar />
            <Hero />
            <Features />
            <HowItWorks />
            <Stats />
            <Testimonials />
            <Contact />
            <Footer />
        </>
    );
}

export default Home;