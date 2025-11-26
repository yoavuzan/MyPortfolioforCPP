import React from "react";

const skills = [
  { name: "React", level: 90 },
  { name: "HTML", level: 85 },
  { name: "CSS", level: 60 },
  { name: "Node.js", level: 85 },
  { name: "Express", level: 80 },
  { name: "MongoDB", level: 75 },
  { name: "SQL", level: 60 },
  { name: "Python (Flask)", level: 85 },
  { name: "C++", level: 80 },
  { name: "Git & GitHub", level: 85 },
  { name: "Linux", level: 70 },
  { name: "Make (Integromat)", level: 87 },
];

export default function TechnicalSkills() {
  const getColor = (level) => {
    const r = Math.floor((255 * (100 - level)) / 100); //RED
    const g = Math.floor((255 * level) / 100); // GREEN
    return `rgb(${r},${g},0)`;
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "15px",
        }}
      >
        {skills.map((skill) => (
          <div key={skill.name}>
            <strong>{skill.name}</strong>
            <div
              style={{
                background: "#e0e0e0",
                borderRadius: "10px",
                overflow: "hidden",
                height: "12px", // סרגל קטן יותר
                marginTop: "5px",
              }}
            >
              <div
                style={{
                  width: `${skill.level}%`,
                  background: getColor(skill.level),
                  height: "100%",
                  borderRadius: "10px 0 0 10px",
                  transition: "width 0.5s ease-in-out",
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
