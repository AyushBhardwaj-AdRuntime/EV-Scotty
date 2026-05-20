import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWidget from "./components/FloatingWidget";
import PreBookModal from "./components/PreBookModal";
import Home from "./pages/Home";
import About from "./pages/About";
import Models from "./pages/Models";
import Services from "./pages/Services";
import HowToBuy from "./pages/HowToBuy";
import Contact from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";

function AppContent() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <ScrollToTop />
      <Navbar onPreBook={openModal} />
      <main>
        <Routes>
          <Route path="/" element={<Home onPreBook={openModal} />} />
          <Route path="/why-ev" element={<About />} />
          <Route path="/models" element={<Models onPreBook={openModal} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/how-to-buy" element={<HowToBuy onPreBook={openModal} />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWidget />
      <PreBookModal isOpen={modalOpen} onClose={closeModal} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
