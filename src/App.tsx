import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Gallery from "@/pages/Gallery";
import Blogs from "@/pages/Blogs";
import Testimonials from "@/pages/Testimonials";
import Contact from "@/pages/Contact";
import Fabrication from "@/pages/services/Fabrication";
import IndustrialPainting from "@/pages/services/IndustrialPainting";
import ParanaHydras from "@/pages/services/ParanaHydras";
import CivilWorks from "@/pages/services/CivilWorks";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <TopBar />
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/fabrication" element={<Fabrication />} />
            <Route path="/services/industrial-painting" element={<IndustrialPainting />} />
            <Route path="/services/parana-hydras" element={<ParanaHydras />} />
            <Route path="/services/civil-works" element={<CivilWorks />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
