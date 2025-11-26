import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1 }}
      style={{ backgroundColor: "rgba(0,0,0,0.3)", textAlign: "center" }}
    >
      <div className="container">
        <h2>Contact Me</h2>
        <p>Reach out via email or connect on LinkedIn:</p>
        <div style={{ marginTop: "20px" }}>
<a
  href="https://mail.google.com/mail/?view=cm&to=yoav547@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  style={{ marginRight: "15px" }}
>
  Email
</a>          
<a href="https://www.linkedin.com/in/yoav-uzan" target="_blank" style={{ marginRight: "15px" }}>LinkedIn</a>
          <a href="https://github.com/yoavuzan" target="_blank">GitHub</a>
        </div>
      </div>
    </motion.section>
  );
}


