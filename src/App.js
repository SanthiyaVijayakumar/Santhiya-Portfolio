import React from "react";
import Navbar from "./components/Navbar";
import santhiya from "./assets/Santhiya.png";
import "./index.css";
import Profile from "./components/Profile";
import Internship from "./components/Internship.jsx";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <Profile />
      <Skills />
      <Internship />
      <Work />
      <Contact />
    </>
  );
}
