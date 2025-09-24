import React from "react";
import "./Team.css";

// Import all member images
import member1 from "../assets/member1.jpeg";
import member2 from "../assets/member2.jpeg";
import member3 from "../assets/member3.jpeg";
import member12 from "../assets/member12.jpg";
import member5 from "../assets/member5.jpeg";
import member6 from "../assets/member6.jpg";
import member7 from "../assets/member7.jpg";
import member8 from "../assets/member8.jpg";
import member9 from "../assets/member9.jpeg";
import member10 from "../assets/member10.jpeg";
import member4 from "../assets/member4.jpg";
// ... import remaining images up to member15

export default function Team() {
  const teamMembers = [
    { img: member1, name: "Dr. Sandya Rani", role: "Founder & CEO", bio: "Visionary leader connecting entrepreneurs and MSMEs." },
    { img: member2, name: "Mr.V Varun kumar", role: "National Executive Director", bio: "Leads national initiatives, drives strategic growth, and empowers teams to achieve impactful results." },
    { img: member3, name: "Mr.S Murukesh", role: "Executive Director", bio: "Oversees organizational strategy, operations, and team performance to achieve impactful results." },
    { img: member12, name: "Mr.L Sarathi", role: "Council President", bio: "Leads the council with strategic vision, fosters collaboration, and drives impactful initiatives for MSMEs and entrepreneurs." },
    { img: member5, name: "Mr.K Sanjay Raaj", role: "Vice President & Referral & QC coordinator", bio: "Supports strategic leadership, oversees key initiatives, and ensures smooth operations across the organization.." },
    { img: member6, name: "Ms.R Divya Dharshini", role: "General Secretary & Zoom in 20X20 Coordinator", bio: "Manages organizational operations, coordinates programs, and ensures effective communication across teams." },
    { img: member7, name: "Ms. P J Nandana", role: "Attendance Coordinator & 60 sec Attention Coordinator", bio: "Ensures smooth meeting flow by managing attendance and facilitating focused 60-second presentations for members." },
    { img: member8, name: "Mr.S Pradeep Kumar", role: "Visitor coordinator", bio: "Welcomes and engages visitors, ensuring meaningful interactions and smooth integration into the network." },
    { img: member4, name: "Mr.M Prabhagaran", role: " Face to Face Coordinator", bio: "Facilitates direct interactions among members, ensuring meaningful networking and stronger business connections." },
    { img: member10, name: "Mr.V Thangaraji", role: "Knowledge sharing coordinator", bio: "Facilitates knowledge exchange by organizing sessions, promoting learning, and empowering members with insights.." },
    { img: member9, name: "Mr.S Tamil Selvan", role: "unwind Coordinator & Buddy Coordinator", bio: "Creates engaging activities that promote relaxation, bonding, and a positive community culture." },

  ];

  return (
    <section id="team" className="team-section">
      <div className="team-header">
        <h2>Our Team Members</h2>
        <p>Meet the talented individuals who make IBN thrive.</p>
      </div>

      <div className="team-cards">
        {teamMembers.map((member, index) => (
          <div className="team-card" key={index}>
            <div className="team-img-wrapper">
              <img src={member.img} alt={member.name} className="team-img" />
            </div>
            <h3>{member.name}</h3>
            <h4>{member.role}</h4>
            <p>{member.bio}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
