import React from "react";
import './App.css'
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Program from "./components/Program";
import SuccessStories from "./components/SuccessStories";
import Resources from "./components/Resources";
import Team from "./components/Team";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Program/>
      <SuccessStories/>
      <Resources/>
      <Team/>
      <AboutUs/>
      <Gallery/>
      <Contact />
      <Footer />
      
      
    </>
  );
}

export default App;
