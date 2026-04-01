import { useState, useEffect, useCallback, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InteractiveSlider from "@/components/InteractiveSlider";
import Curriculum from "@/components/Curriculum";
import Gallery from "@/components/Gallery";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LandingPage = () => {
  const [faqData, setFaqData] = useState([]);
  const [curriculumData, setCurriculumData] = useState([]);

  const fetchData = useCallback(async () => {
    try {
      const [faqRes, currRes] = await Promise.all([
        axios.get(`${API}/faq`),
        axios.get(`${API}/curriculum`),
      ]);
      setFaqData(faqRes.data);
      setCurriculumData(currRes.data);
    } catch (e) {
      console.error("Error fetching data:", e);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleRegister = async (data) => {
    const res = await axios.post(`${API}/register`, data);
    return res.data;
  };

  return (
    <div data-testid="landing-page" className="min-h-screen bg-black">
      <Navbar />
      <HeroSection onRegister={handleRegister} />
      <InteractiveSlider />
      <Curriculum modules={curriculumData} />
      <Gallery />
      <FAQ items={faqData} />
      <Footer onRegister={handleRegister} />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
