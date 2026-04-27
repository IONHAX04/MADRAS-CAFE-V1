import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SignatureDishes from "./components/SignatureDishes";
import MenuCarousel from "./components/MenuCarousel";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Locations from "./components/Locations";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { Toaster } from "./components/ui/toaster";

const Home = () => {
  return (
    <div className="relative bg-brand-gold">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <SignatureDishes />
        <MenuCarousel />
        <About />
        <Gallery />
        <Locations />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
