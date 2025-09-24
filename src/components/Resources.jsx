import React from "react";
import "./Resources.css";

import pdfIcon from "../assets/pdfIcon.jpeg";
import videoIcon from "../assets/videoIcon.jpeg";
import BookIcon from "../assets/BookIcon.jpeg";
import calanderIcon from "../assets/calanderIcon.jpeg";


export default function Resources() {
  const resources = [
    {
      icon: pdfIcon,
      title: "MSME Schemes Guide",
      description: "Comprehensive PDF guide on MSME government schemes.",
      link: "#",
    },
    {
      icon: videoIcon,
      title: "Startup Video Tutorials",
      description: "Step-by-step video tutorials for entrepreneurs and students.",
      link: "#",
    },
    {
      icon: BookIcon,
      title: "Project Documentation Templates",
      description: "Ready-to-use templates for project proposals and reports.",
      link: "#",
    },
     {
      icon: calanderIcon,
      title: "Project Documentation Templates",
      description: "Ready-to-use templates for project proposals and reports.",
      link: "#",
    },
  ];

  return (
    <section id="resources" className="resources">
      <div className="resources-header">
        <h2>Resources</h2>
        <p>Explore our curated resources to help students, faculty, and entrepreneurs grow.</p>
      </div>

      <div className="resources-cards">
        {resources.map((res, index) => (
          <div className="resource-card" key={index}>
            <img src={res.icon} alt={res.title} className="resource-icon" />
            <h3>{res.title}</h3>
            <p>{res.description}</p>
            <a href={res.link} className="btn-resource">View / Download</a>
          </div>
        ))}
      </div>
      <a href="#team" className="btn-team">Explore Our Team Members</a>

    </section>
  );
}
