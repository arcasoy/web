//Import packages
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

//Import assets
import "./assets/global.css";

//Import pages
import HomePage from "./pages/HomePage";
import NEUCapstonePage from "./pages/NEUCapstonePage";
import BVEPage from "./pages/BVEPage";
import AdventPage from "./pages/AdventPage";
import PortfolioSitePage from "./pages/PortfolioSitePage";

//Import components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import FootStretcherPage from "./pages/FootStretcherPage";
import DoverPage from "./pages/DoverPage";
import MotifPage from "./pages/MotifPage";
import NonyxaPage from "./pages/NonyxaPage";

function App() {
  return (
    <div className="App">
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/foot-stretcher" element={<FootStretcherPage />} />
            <Route path="/neu-capstone" element={<NEUCapstonePage />} />
            <Route path="/bve" element={<BVEPage />} />
            <Route path="/advent" element={<AdventPage />} />
            <Route path="/portfolio" element={<PortfolioSitePage />} />
            <Route path="/dover" element={<DoverPage />} />
            <Route path="/motif" element={<MotifPage />} />
            <Route path="/nonyxa" element={<NonyxaPage />} />
          </Routes>
        </BrowserRouter>
        <Footer />
    </div>
  );
}

export default App;
