import React from "react";

import styles from "./About.module.css";
import aboutImage from "../../../public/assets/about/aboutImage.png";
import serverImage from "../../../public/assets/about/serverIcon.png";
import cursorImage from "../../../public/assets/about/cursorIcon.png";
import uiImage from "../../../public/assets/about/uiIcon.png";
import { getImageUrl } from "../../utils";

export const About = () => {
  return (
    <section className={styles.container} id="about">
      <h2 className={styles.title}>About</h2>
      <div className={styles.content}>
        <img
          src={aboutImage}
          alt="Me sitting with a laptop"
          className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
          <li className={styles.aboutItem}>
            <img src={cursorImage} alt="Cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Frontend Developer</h3>
              <p>
                I'm a frontend developer with experience in building responsive
                and optimized sites
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={serverImage} alt="Server icon" />
            <div className={styles.aboutItemText}>
              <h3>Backend Developer</h3>
              <p>
                I have experience developing fast and optimised back-end systems
                and APIs
              </p>
            </div>
          </li>
          <li className={styles.aboutItem}>
            <img src={uiImage} alt="UI icon" />
            <div className={styles.aboutItemText}>
              <h3>Full Stack Developer</h3>
              <p>
                I build complete web applications from front-end interfaces to
                back-end systems, ensuring seamless user experience and
                performance.
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};
