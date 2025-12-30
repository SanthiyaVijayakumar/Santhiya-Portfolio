import React from "react";
import { motion } from "framer-motion";
import "./Work.css";

const projects = [
  {
    title: "Santy’s Book Store",
    description:
      "A responsive Book Store web application with book search, cart, and order history using React and open-source API.",
    tech: "React • CSS • API",
    link: "https://santy-book-store.vercel.app/",
  },
  {
    title: "To-Do List Application",
    description:
      "A dynamic To-Do List app allowing users to add, delete, and track daily tasks with smooth UI interactions.",
    tech: "HTML • CSS • JavaScript",
    link: "https://to-do-list-intern-pe-3.vercel.app/",
  },
  {
    title: "Ticket Booker UI",
    description:
      "A clean and responsive front-end UI for booking flights, hotels, and rental cars.",
    tech: "HTML • CSS",
    link: "https://webathon-topaz.vercel.app/",
  },
  {
    title: "Bakery Website",
    description:
      "A simple bakery website created to enhance HTML and CSS design skills.",
    tech: "HTML • CSS",
    link: "https://bakery-drab.vercel.app/",
  },
];

export default function Work() {
  return (
    <section id="work" className="work-section">
      <h2>Projects</h2>

      <div className="work-grid">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className="work-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <h3>{project.title}</h3>
            <p className="desc">{project.description}</p>
            <p className="tech">{project.tech}</p>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
