//Import packages
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

//Import assets
import "./assets/global.css";

//Import pages
import HomePage from "./pages/HomePage";
import ReliabilityTestPage from "./pages/ReliabilityTestPage";
import NEUCapstonePage from "./pages/NEUCapstonePage";
import BVEPage from "./pages/BVEPage";
import PortfolioSitePage from "./pages/PortfolioSitePage";
import XLogoPage from "./pages/XLogoPage/XLogoPage";
import ThreePage from "./pages/three/ThreePage";

//Import components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import FootStretcherPage from "./pages/FootStretcherPage";
import DoverPage from "./pages/DoverPage";
import MotifPage from "./pages/MotifPage";

function App() {
  return (
    <div className="App">
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/reliability-test" element={<ReliabilityTestPage />} />
            <Route path="/foot-stretcher" element={<FootStretcherPage />} />
            <Route path="/neu-capstone" element={<NEUCapstonePage />} />
            <Route path="/bve" element={<BVEPage />} />
            <Route path="/portfolio" element={<PortfolioSitePage />} />
            <Route path="/x" element={<XLogoPage />} />
            <Route path="/three" element={<ThreePage />} />
            <Route path="/dover" element={<DoverPage />} />
            <Route path="/motif" element={<MotifPage />} />
          </Routes>
        </BrowserRouter>
        <Footer />
    </div>
  );
}

export default App;
