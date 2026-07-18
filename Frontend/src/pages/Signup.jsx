import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import styles from '../App.module.css';

function Signup() {
  // 1. Added email to the initial state
  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    
    // Check if passwords match before sending to backend
    if (formData.password !== formData.confirmPassword) {
      return alert("Passwords do not match!");
    }

    try {
      // 2. Included email in the data sent to the backend
      await axios.post('https://socialconnect-qd0u.onrender.com/signup', {
        username: formData.username,
        email: formData.email,
        password: formData.password
      });
      
      alert("Welcome to Social! Please log in.");
      navigate('/login');
    } catch (err) {
      alert(err.response?.data || "Signup failed. Username or Email might be taken.");
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.signupLogo}>Join Social</div>
        
        <form onSubmit={handleSignup} className={styles.authForm}>
          <input 
            type="text" 
            name="username" 
            placeholder="Choose a Username" 
            required
            className={styles.authInput} 
            onChange={handleChange} 
          />
          
          {/* 3. New Email Input Field */}
          <input 
            type="email" 
            name="email" 
            placeholder="Enter your Email" 
            required
            className={styles.authInput} 
            onChange={handleChange} 
          />

          <input 
            type="password" 
            name="password" 
            placeholder="Create a Password" 
            required
            className={styles.authInput} 
            onChange={handleChange} 
          />
          <input 
            type="password" 
            name="confirmPassword" 
            placeholder="Confirm Password" 
            required
            className={styles.authInput} 
            onChange={handleChange} 
          />
          
          <button type="submit" className={styles.signupButton}>
            Sign Up
          </button>
        </form>

        <div className={styles.authText}>
          Already a member? <Link to="/login" className={styles.signupLink}>Log In</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;