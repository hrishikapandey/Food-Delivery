import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Form.module.css";
import burgerImage from "../assets/Art.png";
import Logo from "../assets/logo (3).png";

const Form = () => {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const toggleForm = () => {
    setIsLogin((prev) => !prev);
    setFormData({ name: "", phone: "", email: "", password: "" });
    setErrors({});
  };

  const validateForm = () => {
    let newErrors = {};

    if (!isLogin && !formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!isLogin && (!/^[0-9]{10}$/.test(formData.phone))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      navigate("/home");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.container}>
    <div className={styles.adminButtonContainer}>
        <button className={styles.adminButton} onClick={() => navigate("/admin-signup")}>
          Admin Sign Up
        </button>
      </div>
   
      <div className={styles.formContainer}>
        <h1 className={styles.logo}>
          <img src={Logo} alt="Company Logo" />
        </h1>
        <h2 className={styles.welcome}>{isLogin ? "Welcome Back 👋" : "Welcome 👋"}</h2>
        <p className={styles.tagline}>
          {isLogin
            ? "Log in to continue enjoying our services."
            : "Today is a new day. It's your day. You shape it. Sign up to start ordering."}
        </p>
        <form className={styles.form} onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <label className={styles.label}>
                Name
                <input
                  className={styles.input}
                  type="text"
                  name="name"
                  placeholder="eg. John A"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <span className={styles.error}>{errors.name}</span>}
              </label>
              <label className={styles.label}>
                Phone Number
                <input
                  className={styles.input}
                  type="tel"
                  name="phone"
                  placeholder="Enter your 10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <span className={styles.error}>{errors.phone}</span>}
              </label>
            </>
          )}
          <label className={styles.label}>
            Email
            <input
              className={styles.input}
              type="email"
              name="email"
              placeholder="Example@email.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </label>
          <label className={styles.label}>
            Password
            <input
              className={styles.input}
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span className={styles.error}>{errors.password}</span>}
          </label>
          <button className={styles.button} type="submit">
            {isLogin ? "Log In" : "Continue"}
          </button>
        </form>
        <p className={styles.signin}>
          {isLogin ? (
            <>Don't have an account? <a href="#" className={styles.signinLink} onClick={toggleForm}>Sign up</a></>
          ) : (
            <>Already have an account? <a href="#" className={styles.signinLink} onClick={toggleForm}>Sign in</a></>
          )}
        </p>
      </div>
      <div className={styles.heroContainer}>
        <img src={burgerImage} alt="Delicious burgers" className={styles.heroImage} />
      </div>
    </div>
  );
};

export default Form;
