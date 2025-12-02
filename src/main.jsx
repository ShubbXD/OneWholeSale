import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AboutUs from "./pages/About1";
import Brands from "./pages/Brands";
import Footer from "./components/Footer";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/brands" element={<Brands />} />
      </Routes>
    </BrowserRouter>
    <Footer />
  </StrictMode>
);
