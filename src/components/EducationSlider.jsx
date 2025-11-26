import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./EducationSlider.css";

const projects = [
  {
    id: 1,
    title: "B.Sc. Degree in Computer Science",
    description: `Completed a Bachelor’s degree in Computer Science with coursework covering data structures, algorithms, databases, and software engineering.
Developed a strong foundation in computational thinking, logic, and problem-solving.`,
    image:
      "https://media.licdn.com/dms/image/v2/D4E22AQEoRKQA0RZgjg/feedshare-shrink_2048_1536/B4EZcMMoAKHAAs-/0/1748256330386?e=1764806400&v=beta&t=u_lubAhjxgD-zJePc_2UmhL3NCubr78X2e50R6_Z_d0",
  },
  {
    id: 2,
    title: "ExcellenTeam  In Python and CPP",
    description: `A professional training and internship program focused on software development methodologies and teamwork.
Worked on collaborative projects, practiced agile workflows, and strengthened problem-solving and version control (Git) skills.`,
    image:
      "https://media.licdn.com/dms/image/v2/D4E22AQH_0I59bsWqhQ/feedshare-shrink_800/feedshare-shrink_800/0/1693854039648?e=1764806400&v=beta&t=ZGRmwnH2-AK8mPBQoPjJSD-CUbqPevikDTujQaus2_E",
  },
  {
    id: 3,
    title: "Full Stack Web Developer Bootcamp",
    description: `An intensive 3-month program focused on full-stack web development using the MERN stack (MongoDB, Express, React, Node.js).
Built several full-scale web applications from scratch, applying best practices in OOP, clean architecture, and RESTful API design.
- Learned to use GitHub Copilot for AI-assisted coding and code review.
- Final project: “Learnify” — an AI-driven platform for creating and managing online courses.`,
    syllabusLink: "https://drive.google.com/file/d/1f_0Z5crSCXjv1PA0We91EkBwLljZLRGF/view",
    image:
      "https://media.licdn.com/dms/image/v2/D4E22AQET9UV8gOaJ-w/feedshare-shrink_1280/B4EZoC9.r2HoAs-/0/1760986393903?e=1764806400&v=beta&t=CWgz1zD0Bb8K7cfJayU2Gi_zRiLgb6olCm0Svg1Fvp8",
  },
  {
    id: 4,
    title: "Udemy Full Python Courses",
    description: `Completed several comprehensive Python courses on Udemy, covering programming fundamentals, data analysis, and automation.
Practiced writing clean, efficient Python code and gained hands-on experience through real-world exercises.`,
    image:
      "https://udemy-certificate.s3.amazonaws.com/image/UC-904af07c-5ed2-4b6e-87f0-ff8f5f93fa57.jpg?v=1747830501000",
  },
];

export default function EducationSlider() {
  return (
    <div className="education-slider-container">
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={1}
        grabCursor={true}
        loop={true}
        style={{
          "--swiper-navigation-color": "#222",
          "--swiper-navigation-size": "24px",
        }}
      >
        {projects.map((project) => (
          <SwiperSlide key={project.id}>
            <div className="education-slide">
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.syllabusLink && (
                <a
                  href={project.syllabusLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Course Syllabus
                </a>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}