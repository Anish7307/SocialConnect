import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import styles from './navbar.module.css';

const Sidebar = ({ currentUser }) => {
  const navigate = useNavigate();

  const handleProfileClick = (e) => {
    if (!currentUser) {
      e.preventDefault();
      alert("Login to see your posts");
      navigate('/login');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    window.location.href = '/login';
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.brand}>Social</div>

      <nav className={`${styles.menu} d-flex flex-column`}>
        <Link to="/" className={styles.navItem}>
          <span>🏠</span> <span className={styles.navText}>Home</span>
        </Link>
        <Link to="/search" className={styles.navItem}>
          <span>🔍</span> <span className={styles.navText}>Search</span>
        </Link>
      
        
        {/* NEW: Create Post Button in Navbar (Only shows if logged in) */}
        {currentUser && (
          <Link to={`/profile/${currentUser.username}`} className={styles.navItem}>
             <span>✍️</span> <span className={styles.navText}>Create Post</span>
          </Link>
        )}
        
        {!currentUser ? (
          <>
            <Link to="/login" className={styles.navItem}>
              <span>🔑</span> <span className={styles.navText}>Login</span>
            </Link>
            <Link to="/signup" className={styles.navItem}>
              <span>📝</span> <span className={styles.navText}>Sign Up</span>
            </Link>
          </>
        ) : (
          <div onClick={handleLogout} className={styles.navItem} style={{ cursor: 'pointer' }}>
             <span>🚪</span> <span className={styles.navText}>Logout</span>
          </div>
        )}
      </nav>

      <Link 
        to={currentUser ? `/profile/${currentUser.username}` : '#'} 
        className={styles.profileBox} 
        onClick={handleProfileClick}
      >
        <div className={styles.avatar}>
          {currentUser ? currentUser.username.charAt(0).toUpperCase() : '?'}
        </div>
        <span className="ms-3 fw-bold">
          {currentUser ? currentUser.username : 'Guest'}
        </span>
      </Link>
    </div>
  );
};

export default Sidebar;