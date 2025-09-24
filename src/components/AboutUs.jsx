import React from "react";
import "./AboutUs.css";
import Kalpataru from "../assets/Kalpataru.jpeg"; // replace with your image

export default function AboutUs() {
  return (
    <section id="about" className="about">
      <div className="about-left">
        <img src={Kalpataru} alt="About Us" className="about-img" />
      </div>

      <div className="about-right">
        <h2 className="about-title">About Us</h2>
        <div className="about-paragraph fade-in">
          <p>
            In 2014, IBNMSME (Institute for Business and MSME Services) was founded with the vision of connecting entrepreneurs with the numerous schemes, benefits, and opportunities offered by the Ministry of MSME. Over the years, IBNMSME played a vital role as a bridge between MSME and entrepreneurs, helping startups and small businesses gain access to funding, resources, and institutional support.
          </p>
        </div>
         <div className="about-paragraph fade-in">
          <p>
           With the changing needs of the entrepreneurial ecosystem, we have now expanded our mission under Kalpataru Edu. In addition to supporting entrepreneurs, we extend our services to educational institutions, host institutes, incubation centres, and project-based initiatives.
          </p>
        </div>
         <div className="about-paragraph fade-in">
          <p>
            Our expertise lies in facilitating documentation, compliance, and proposal preparation-ensuring that institutions and entrepreneurs can seamlessly engage with government schemes and incubation support systems.
          </p>
        </div>
         <div className="about-paragraph fade-in">
          <p>
           At Kalpataru Edu, we remain committed to empowering innovation, entrepreneurship, and institutional growth by continuing our role as a trusted enabler between policy and practice.
          </p>
        </div>




        <div className="about-paragraph fade-in">
          <p>
            At Kalpataru, we are dedicated to empowering students, faculty, and entrepreneurs by bridging the gap with MSME opportunities.
          </p>
        </div>

        <div className="about-paragraph fade-in delay-1">
          <p>
            Our mission is to nurture innovation and growth by offering tailored support, resources, and collaborative platforms.
          </p>
        </div>

        <div className="about-paragraph fade-in delay-2">
          <p>
            Through networking, incubation, and training, we create a sustainable ecosystem where ideas transform into impactful enterprises.
          </p>
        </div>

        <div className="about-paragraph fade-in delay-3">
          <p>
            With a visionary approach, Kalpataru continues to inspire and enable entrepreneurial journeys toward global success.
          </p>
        </div>
      </div>
    </section>
  );
}
