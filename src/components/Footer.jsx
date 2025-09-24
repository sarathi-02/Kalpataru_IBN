import React from "react";
import "./Footer.css";
import kalpataru from "../assets/kalpataru.jpeg";
import IBN1 from "../assets/IBN1.jpeg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faFacebookF, 
  faTwitter, 
  faInstagram, 
  faLinkedinIn, 
  faYoutube, 
  faWhatsapp 
} from "@fortawesome/free-brands-svg-icons";

export default function CornerLogos() {
  return (
    <div className="corner-logos">
      <img src={kalpataru} alt="Logo 1" className="corner-logo top-left" />
      <img src={IBN1} alt="Logo 2" className="corner-logo top-right" />

      <div className="social-icons">
  <a href="https://www.facebook.com/share/19fSP9SAxZ/?mibextid=wwXIfr"><FontAwesomeIcon icon={faFacebookF} /></a>
  <a href="#"><FontAwesomeIcon icon={faTwitter} /></a>
  <a href="https://www.instagram.com/kalpataru_ibn?igsh=MWd3MmNnNGRhNHc3cA%3D%3D&utm_source=qr"><FontAwesomeIcon icon={faInstagram} /></a>
  <a href="#"><FontAwesomeIcon icon={faLinkedinIn} /></a>
  <a href="#"><FontAwesomeIcon icon={faYoutube} /></a>
  <a href="https://whatsapp.com/channel/0029VbAovjZEFeXmLoAqbL0W"><FontAwesomeIcon icon={faWhatsapp} /></a>
</div>


      <div className="footer-bottom">
        <p>© 2025 Kalpataru. All Rights Reserved.</p>
      </div>
    </div>
  );
}
