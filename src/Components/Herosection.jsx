import React from "react";
import styles from "./Herosection.module.css";
import orange from "../assets/orange.png"; // Replace with the actual path to the image
import girlimg from "../assets/girlimg.png";
import girlimg2 from "../assets/girlimg2.png";

const Herosection = () => {
  return (
    <section className={styles.heroSection}>
      {/* Hero Text Section */}
      <div className={styles.heroText}>
        <p>Order restaurant food, takeaway, and groceries.</p>
        <h1>
          Feast Your Senses,<br /> <span className={styles.orangeText}>Fast and Fresh</span>
        </h1>
        <div className={styles.searchBox}>
        <div className={styles.searchField}>
          <input
            type="text"
            placeholder="e.g. EC4R 3TE"
            className={styles.searchInput}
          />
          <button className={styles.searchButton}>Search</button>
        </div>
      </div>
      
      </div>

      {/* Hero Image Section */}
      <div className={styles.heroImage}>
        <img src={girlimg2} alt="Hero" />
      </div>

      {/* Hero Steps Section */}
      <div className={styles.heroSteps}>
        <div className={styles.orangeContainer}>
          <img
            src={orange}
            alt="Progress steps background"
            className={styles.orangeImage}
          />
          <img src={girlimg} alt="Girl" className={styles.girlImage} />
          <div className={styles.step}>
            <p>1</p>
            <span className={styles.stepText}>We've received your order!</span>
          </div>
          <div className={styles.step}>
            <p>2</p>
            <span className={styles.stepText}>Order Accepted!</span>
          </div>
          <div className={styles.step}>
            <p>3</p>
            <span className={styles.stepText}>Your rider's nearby!</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;
