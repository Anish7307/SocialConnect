import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import styles from '../App.module.css';

function Login({ setCurrentUser }) {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://socialconnect-qd0u.onrender.com/login', formData);
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', formData.username);
      
      setCurrentUser({ username: formData.username });
      navigate('/'); 
    } catch (err) {
      alert(err.response?.data || "Login failed. Please check your credentials.");
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.authLogo}>Social</div>
        
        <form onSubmit={handleLogin} className={styles.authForm}>
          <input 
            type="text" 
            name="username" 
            placeholder="Username" 
            required
            className={styles.authInput} 
            onChange={handleChange} 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            required
            className={styles.authInput} 
            onChange={handleChange} 
          />
          <button type="submit" className={styles.authButton}>
            Log In
          </button>
        </form>

        <div className={styles.authText}>
          Don't have an account? <Link to="/signup" className={styles.authLink}>Sign Up</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;