import React from "react";
import logo from "../assets/theta-logo.png";
const CompactFooter = () => {
  return (
    <footer className="compact-footer">
      <div className="footer-container">
        <div>
        <img src={logo} alt="Theta Sound Logo" className="footer-logo" />

         <span>Theta Sound.in</span>
         <p>Crafting Sound of Success</p>

        </div>
        <div className="footer-info">
          <div className="footer-bottom">
        © {new Date().getFullYear()} Theta Sound. All rights reserved.
      </div>
          <span> Contact Us :
            <a href="mailto:theta.sound.info@gmail.com"> theta.sound.info@gmail.com</a>
            
          </span>
        </div>
        <div className="footer-links">
          <a href="#about-us">About</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
      
    </footer>
  );
};

export default CompactFooter;
