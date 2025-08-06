import React from "react";
import styles from "./Navbar.module.css"; // Import CSS module for styling
import Logo from "../assets/logo (3).png";
import maleimg from "../assets/Male User.png";  // Import logo image

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>
        <img src={Logo} alt="Company Logo" />
      </h1>
      <ul className={styles.navLinks}>
        <li>Home</li>
        <li>Browse Menu</li>
        <li>Special Offers</li>
        <li>Restaurants</li>
        <li>Track Order</li>
      </ul>
      <div className={styles.navActions}>
       
        <button className={styles.loginButton}>
        <img src={maleimg} alt="icon" className={styles.loginImage} />
        Login/Signup
      </button>
      
      </div>
    </nav>
  );
};

export default Navbar;
