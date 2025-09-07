import React from 'react';
import logo from '../assets/theta-logo.png'; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Company Logo" />
      </div>
      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about-us">About Us</a> 
        <a href="#products">Products</a>  
        <a href="#contact">Contact</a>    
        <a href="#signup" className="cta-link">Sign-Up</a>
        <a href="#preorder" className="cta-link">Pre-Order</a>
      </div>
    </nav>
  );
};

export default Navbar;
