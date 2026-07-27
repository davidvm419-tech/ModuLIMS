// hooks imports
import { useAuth } from "../context/AuthContext";

// components imports
import Navbar from "../ui/Navbar";
import SamplesOverview from "../samples/SamplesOverview";
import Footer from "../ui/Footer";

export default function MainDashboard() {
    return (

        <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-primary/10">
            <Navbar/>

            <main className="flex-1 max-w-screen-xl w-full mx-auto p-6 pt-20">
                <SamplesOverview />
            </main>

            <Footer/>
        </div>
    );
}