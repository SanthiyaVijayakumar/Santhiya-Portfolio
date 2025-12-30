import React from "react";
import "./Internship.css";
import certificate from "../assets/infosys internship.pdf";

export default function Internship() {
  return (
    <section id="internship" className="internship-section">
      <h2>Internship</h2>

      <div className="internship-card">
        <span className="badge">Infosys</span>

        <h3>Full Stack Web Development Intern</h3>
        <p className="duration">Oct 2024 – Dec 2024 · Remote</p>

        
          <h4>Developed <strong>DebateVerse</strong>, a full-stack debate platform</h4>
          <h5>Built with <strong>React, Node.js, MySQL</strong></h5>
          <h5>Integrated REST APIs for real-time interaction</h5>
          <h5>Designed responsive and user-friendly UI</h5>
        

        <a
          href={certificate}
          target="_blank"
          rel="noreferrer"
          className="certificate-btn"
        >
          View Certificate
        </a>
      </div>
    </section>
  );
}
