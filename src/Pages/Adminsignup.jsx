import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Adminsignup.module.css"; // Importing CSS module

const AdminSignup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    id: "",
    role: "admin",
  });
  const [errors, setErrors] = useState({});

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 
  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Admin Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!/^[0-9]{10}$/.test(formData.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Admin registered successfully!");
      navigate("/admin-dashboard"); // Redirect after successful signup
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.signupBox}>
        <h2 className={styles.heading}>Admin Sign Up</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.label}>
            Admin Name
            <input
              type="text"
              name="name"
              className={styles.input}
              placeholder="Enter Admin Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className={styles.error}>{errors.name}</span>}
          </label>

          <label className={styles.label}>
            Email
            <input
              type="email"
              name="email"
              className={styles.input}
              placeholder="admin@example.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </label>

          <label className={styles.label}>
            Phone Number
            <input
              type="tel"
              name="phone"
              className={styles.input}
              placeholder="10-digit number"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className={styles.error}>{errors.phone}</span>}
          </label>

          <label className={styles.label}>
            Password
            <input
              type="password"
              name="password"
              className={styles.input}
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <span className={styles.error}>{errors.password}</span>}
          </label>
          <label className={styles.label}>
            Admin ID
            <input
              type="id"
              name="id"
              className={styles.input}
              placeholder="A21701"
              value={formData.id}
              onChange={handleChange}
            />
            {errors.id && <span className={styles.error}>{errors.id}</span>}
          </label>
          <label className={styles.label}>
  Admin Role
  <input
    type="text"  
    name="role"  
    className={styles.input}
    placeholder="Manager"
    value={formData.role}
    onChange={handleChange}
    list="adminroles"
  />
  <datalist id="adminroles">
    <option value="Manager" />
    <option value="Chef" />
    <option value="Waiter" />
    <option value="CEO" />
    <option value="Owner" />
  </datalist>
  {errors.role && <span className={styles.error}>{errors.role}</span>}
</label>

          
            

          <button className={styles.button} type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default AdminSignup;
