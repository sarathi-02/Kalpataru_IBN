import React from "react";
import "./Home.css";
import IBN1 from "../assets/IBN1.jpeg";

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="home-logo">
        <img src={IBN1} alt="IBN Logo" className="home-logo-img" />
      </div>

      <div className="home-content">
        <h1>Welcome to <span>Kalpataru</span></h1>
        <h1> Empowering Ideas,Enabling Growth</h1>
        <h2>Connecting Students,Faculty & Entrepreneurs with MSME Opportunities</h2>
        <h2> IBN stands for International Business Network</h2>
        <p>
         
         
A entrepreneurially managed, marketing developmental body, which is the brain child of <span className="highlight"> Dr. Sandya Rani </span>, highly aimed at helping SMEs grow multifold by developing high net worth business owners networking, resulting in strong bottom line and better profits with smart working formula of ” word of mouth marketing”. This is the millennial way of growing an enterprise in a highly effective and profitable manner. The evolution happens very fast. All the members who are part of a Council (which is an Area or comprising specific areas in a city) will attend IBN Council meetings to Build Business networks and to exchange quality business leads which puts them amidst a  powerful network.
        </p>
        <a href="#program" className="btn">Explore Programs</a>
      </div>
    </section>
  );
}
