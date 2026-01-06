import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Studio from "./pages/Studio";
import Footer from "./components/Footer"; // Import the new Footer

export default function App() {
  return (
    <main className="bg-white scroll-smooth selection:bg-black selection:text-white">
      <Navbar />

      <div id="home">
        <Home />
      </div>

      <Projects />

      <Studio />

      {/* Replaced the HTML footer with the new Component */}
      <Footer />
    </main>
  );
}
