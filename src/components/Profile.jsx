import React from "react";
import "./Profile.css";
import profilePic from "../assets/Santhiya.png";
import resume from "../assets/SANTHIYA.pdf";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Profile() {
  return (
    <section id="profile">
      <div className="profile-container">
        {/* LEFT CONTENT */}
        <div className="profile-text">
          {/* Line 1 */}
          <h1 className="profile-heading">
            Hi I’m <span>Santhiya V</span>
          </h1>
 
          <h1 className="profile-subheading">And I'm a 
            <span className="java"> Java Developer</span> &{" "}
            <span className="frontend">Frontend Enthusiast.</span>
          </h1>


          {/* Line 3 */}
          <div className="social-icons">
            <a href="mailto:vsanthiyakumar364@gmail.com">
              <FaEnvelope />
            </a>
            <a
              href="https://www.linkedin.com/in/santhiyav2005/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/SanthiyaVijayakumar"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>
          </div>

          {/* Line 4 */}
          <a
            href={resume}
            className="resume-btn"
            target="_blank"
            rel="noreferrer"
          >
            My Resume
          </a>
        </div>

        {/* RIGHT IMAGE */}
        <div className="profile-image">
          <img src={profilePic} alt="Profile" className="profile-img" />
        </div>
      </div>
    </section>
  );
}
