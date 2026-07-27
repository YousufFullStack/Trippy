import Destination from "../components/Destination";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Trip from "../components/Trip";
import Footer from "../components/Footer";

function Home() {
    return (
        <>
            <Navbar />

            <Hero
                cName="hero"
                heroImg="https://images.unsplash.com/photo-1759681770982-313332e7f42c?q=80&w=1075&auto=format&fit=crop"
                title="Your Journey Your Story"
                text="Choose your Favourite Destination"
                buttonText="Travel Plan"
                url="/"
                btnClass="show"
            />

            <Destination />
            <Trip />
            <Footer />
        </>
    );
}

export default Home;