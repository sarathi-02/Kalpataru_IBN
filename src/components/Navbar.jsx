import React from "react";
import "./Navbar.css"; // import CSS
import Kalpataru from "../assets/kalpataru.jpeg"; // 👈 correct


export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={Kalpataru} alt="IBN MSME" className="logo-img"></img>
        <h3 className='text'>Kalpataru</h3>
      </div>
      <ul className="nav-links ">
        <li><a href="#home">Home</a></li>
        <li><a href="#program">Program</a></li>
         <li><a href="#resources">Resources</a></li>
        
        <li><a href="#about">About Us</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
