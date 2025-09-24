import React from "react";
import "./Program.css";

import scheme from "../assets/scheme.jpeg";
import Host from "../assets/Host.jpeg";
import incubation from "../assets/incubation.jpeg";
import project from "../assets/project.jpeg";
import Entre from "../assets/Entre.jpeg";
import  Startup from "../assets/Startup.jpeg";


export default function Program() {
  return (
    <section id="program" className="program">
      <div className="program-header">
        <h2>Our Programs</h2>
        <p>
          Explore our wide range of initiatives designed to empower students,
          faculty, and entrepreneurs with growth opportunities.
        </p>
      </div>

      <div className="program-cards">
        <div className="card">
          <img src={scheme} alt="MSME Scheme Facilitation" className="card-img" />
          <h3>MSME Scheme Facilitation</h3>
          <p>
            Guidance and support for availing MSME schemes, subsidies, and
            financial assistance programs.
          </p>
        </div>

        <div className="card">
          <img src={Host} alt="Host Institute Documentation" className="card-img" />
          <h3>Host Institute Documentation</h3>
          <p>
            Assistance with official documentation required for host institutes
            to collaborate and grow with MSMEs.
          </p>
        </div>

        <div className="card">
          <img src={incubation} alt="Incubation Centre Support" className="card-img" />
          <h3>Incubation Centre Support</h3>
          <p>
            Helping institutes and entrepreneurs with incubation centre setup
            and operational support.
          </p>
        </div>

        <div className="card">
          <img src={project} alt="Project Proposal" className="card-img" />
          <h3>Project Proposal & Documentation Services</h3>
          <p>
            Professional preparation and submission of project proposals,
            ensuring compliance with MSME standards.
          </p>
        </div>

        <div className="card">
          <img src={Entre} alt="Entrepreneur Support" className="card-img" />
          <h3>Entrepreneur Support Services</h3>
          <p>
            Tailored programs to help entrepreneurs access networks, funding,
            and mentorship opportunities.
          </p>
        </div>

        <div className="card">
          <img src={Startup} alt="Business Growth Support" className="card-img" />
          <h3>Business Growth Support</h3>
          <p>
            Strategic support services for scaling businesses with MSME
            opportunities and government collaborations.
          </p>
        </div>


      </div>
    </section>
  );
}
