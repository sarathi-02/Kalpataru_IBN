import React from "react";
import "./Gallery.css";

// Import your 20 images here
import image1 from "../assets/gallery/image1.jpg";
import image2 from "../assets/gallery/image2.jpg";
import image3 from "../assets/gallery/image3.jpg";
import image4 from "../assets/gallery/image4.jpg";
import image5 from "../assets/gallery/image5.jpg";
import image6 from "../assets/gallery/image6.jpg";
import image7 from "../assets/gallery/image7.jpg";
import image8 from "../assets/gallery/image8.jpg";
import image9 from "../assets/gallery/image9.jpg";
import image10 from "../assets/gallery/image10.jpg";
import image11 from "../assets/gallery/image11.jpg";
import image12 from "../assets/gallery/image12.jpg";
import image13 from "../assets/gallery/image13.jpg";
import image14 from "../assets/gallery/image14.jpg";
import image15 from "../assets/gallery/image15.jpg";
import image16 from "../assets/gallery/image16.jpg";
import image17 from "../assets/gallery/image17.jpg";
import image18 from "../assets/gallery/image18.jpg";
import image19 from "../assets/gallery/image19.jpg";
import image20 from "../assets/gallery/image20.jpg";
import image21 from "../assets/gallery/image21.jpg";
import image22 from "../assets/gallery/image22.jpg";
import image23 from "../assets/gallery/image23.jpg";
import image24 from "../assets/gallery/image24.jpg";
import image25 from "../assets/gallery/image25.jpg";

// ... continue until img20

export default function Gallery() {
  const images = [
    image1, image2, image3,image4,image5,image6,image7,image8,image9,image10,image11,image12,image13,image14,image15,image16,image17,image18,image19,image20,image21,image22,image23,image24,image25
    // ... add all your 20 imported images
  ];

  return (
    <section id="gallery" className="gallery-section">
      <h2 className="gallery-title">Our Gallery</h2>
      <div className="gallery-grid">
        {images.map((src, index) => (
          <div className="gallery-card" key={index}>
            <img src={src} alt={`Gallery ${index + 1}`} className="gallery-img" />
          </div>
        ))}
      </div>
    </section>
  );
}
