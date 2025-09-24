import React from "react";
import "./SuccessStories.css";

import story1 from "../assets/story1.jpeg";
import story2 from "../assets/story2.jpeg";
import story3 from "../assets/story3.jpeg";

export default function SuccessStories() {
  const stories = [
    {
      img: story1,
      name: "Varun Kumar V",
      role: "Founder, Mercivus",
      quote:
        "IBN has transformed my vision into reality. The networking and mentorship provided is invaluable.",
    },
    {
      img: story2,
      name: "Murukesh S",
      role: "Entrepreneur",
      quote:
        "Thanks to IBN, my startup secured funding and mentorship that accelerated our growth tremendously.",
    },
    {
      img: story3,
      name: "Nandana  P J",
      role: "Student Entrepreneur",
      quote:
        "The programs helped me understand MSME opportunities and connected me with the right mentors.",
    },
  ];

  return (
    <section id="success" className="success-stories">
      <div className="success-header">
        <h2>Success Stories</h2>
        <p>
          Real experiences from our members who have benefited from IBN programs
          and initiatives.
        </p>
      </div>

      <div className="success-cards">
        {stories.map((story, index) => (
          <div className="success-card" key={index} style={{ animationDelay: `${index * 0.2}s` }}>
            <div className="success-img-wrapper">
              <img src={story.img} alt={story.name} className="success-img" />
            </div>
            <h3>{story.name}</h3>
            <h4>{story.role}</h4>
            <p>"{story.quote}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}
