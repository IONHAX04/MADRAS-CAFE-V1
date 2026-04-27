import React, { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import SmoothScroll from "./components/SmoothScroll";
import SparkCursor from "./components/SparkCursor";
import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import HorizontalScrollSection from "./components/HorizontalScrollSection";
import MenuShowcase from "./components/MenuShowcase";
import Gallery from "./components/Gallery";
import MailingList from "./components/MailingList";
import Footer from "./components/Footer";
import FAB from "./components/FAB";
import { Toaster } from "./components/ui/toaster";

const Home = () => {
  return (
    <div className="relative bg-white">
      <Navbar />
      <main>
        <HeroCarousel />
        <HorizontalScrollSection />
        <MenuShowcase />
        <Gallery />
        <MailingList />
      </main>
      <Footer />
      <FAB />
    </div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="App">
      <SparkCursor />
      {loading && <SplashScreen />}
      <SmoothScroll>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </SmoothScroll>
      <Toaster />
    </div>
  );
}

export default App;
