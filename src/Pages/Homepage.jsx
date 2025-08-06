// HomePage.jsx
import React from "react";
import Navbar from "../Components/Navbar"; // Adjust the import if Navbar is in a different folder
import styles from "./HomePage.module.css"; // Import HomePage CSS module
import Herosection from "../Components/Herosection"

const HomePage = () => {
  return (
    <div className={styles.container}>
      {/* Promo Bar */}
      <div className={styles.promoBar}>
  Get 5% Off your first order, <span className={styles.promoCode}>Promo: ORDER5</span>
  <span className={styles.Location}>Regent Street, A4, A4201, London</span>
  <button className={styles.cartButton}>My Cart</button>
</div>


      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
     <Herosection/>
    </div>
  );
};

export default HomePage; // Ensure this is a default export
