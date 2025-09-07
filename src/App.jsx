import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import ProductCards from "./components/ProductCards";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <AboutUs />   
      <ProductCards /> 
      <Footer />    
    </div>
  );
}

export default App;
