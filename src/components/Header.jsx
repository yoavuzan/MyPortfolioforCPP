import React from "react";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.section
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{ textAlign: "center", paddingTop: "80px", paddingBottom: "80px" }}
    >
      {/* תמונת פרופיל */}
      <img
        src="https://media.licdn.com/dms/image/v2/D4E03AQG_qCdC4QJnRg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1683013538348?e=1764806400&v=beta&t=XISL4Lx9OQZTVh2ZVdLKJb1FolXHSBhdZecTYlw9uZQ"
        alt="Yoav Uzan"
        style={{
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          marginBottom: "20px",
          border: "3px solid #ffd700",
        }}
      />

      <h1 style={{ fontSize: "4rem" }}>Yoav Uzan</h1>
      <p style={{ fontSize: "1.2rem", maxWidth: "700px", margin: "20px auto" }}>
        I believe every line of code tells a story — this is mine.
      </p>
      <div style={{ marginTop: "30px" }}>
        <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=yoav547@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  style={{ marginRight: "15px" }}
>
  Email
</a>
        <a
          href="https://www.linkedin.com/in/yoav-uzan"
          target="_blank"
          style={{ marginRight: "15px" }}
        >
          LinkedIn
        </a>
        <a href="https://github.com/yoavuzan" target="_blank">
          GitHub
        </a>
      </div>
    </motion.section>
  );
}
