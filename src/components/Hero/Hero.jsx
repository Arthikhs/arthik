import React from "react";

import styles from "./Hero.module.css";
import heroImage from "../../../public/assets/hero/final.png";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Arthik H S </h1>
        <p className={styles.description}>
          Full-Stack Developer with expertise in Java, Spring Boot, and the MERN stack, experienced in building scalable backend systems and modern web applications. Strong foundation in Data Structures, microservices architecture, and cloud deployment (AWS, Docker). Passionate about developing secure, high-performance solutions while continuously advancing technical expertise.
        </p>
        <div className={styles.buttonGroup}>
          <a href="mailto:myemail@email.com" className={styles.contactBtn}>
            Contact Me
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.resumeBtn}
          >
            View Resume
          </a>
        </div>
      </div>
      <img src={heroImage} alt="Hero image of me" className={styles.heroImg} />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};

export default Hero;
