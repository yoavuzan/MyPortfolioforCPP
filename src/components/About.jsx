import React from "react";
import { motion } from "framer-motion";
import TechnicalSkills from "./TechnicalSkills.jsx";
import EducationSlider from "./EducationSlider.jsx";
import Experience from "./Experience.jsx";

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="container" style={{ textAlign: "center" }}>
        <h2>About Me</h2>
        <p>
          B.Sc. Computer Science graduate with solid academic foundations in
          algorithms, data structures, and memory management. I have practical,
          beginner-to-intermediate experience with C++, including building
          several Bootcamp projects such as a chess game, multithreaded
          applications, and additional system-focused exercises — all available
          on my GitHub. These projects helped me gain hands-on familiarity with
          C++, CMake, object-oriented programming, and basic performance
          considerations. I completed an online Udemy C++ course to strengthen
          my understanding of the language and its core principles, and I am
          continuously improving through self-learning and project work. I am
          highly motivated, curious, and comfortable working through technical
          challenges methodically. I’m looking for an opportunity to grow my C++
          skills further, work alongside experienced engineers, and contribute
          to performance-oriented systems while learning best practices in
          high-performance software development.{" "}
        </p>
        <div
          style={{
            width: "100%",
            maxWidth: "800px",
            margin: "0 auto",
            padding: "0",
            boxSizing: "border-box",
          }}
        >
          <h2>Education</h2>
          <EducationSlider />

          <h2 style={{ marginTop: "20px" }}>Experience</h2>
          <Experience />
        </div>
        <h2>Technical Skills</h2>
        <TechnicalSkills />
      </div>
    </motion.section>
  );
}
