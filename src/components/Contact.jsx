import React from "react";
import { motion } from "framer-motion";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>

      <motion.form
        className="contact-form"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="field">
          <input type="text" required />
          <label>Name</label>
        </div>

        <div className="field">
          <input type="email" required />
          <label>Email</label>
        </div>

        <div className="field">
          <textarea rows="6" required></textarea>
          <label>Message</label>
        </div>

        <button type="submit">Send Message</button>
      </motion.form>
    </section>
  );
}
