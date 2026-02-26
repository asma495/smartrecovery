// components/Login.js
import React, { useState } from "react";
import "../css/Login.css";
import "@fortawesome/fontawesome-free/css/all.min.css"; 
import bgImage from '../assets/bg.png';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate user data based on email
    const userEmail = formData.email;
    const userName = userEmail.split('@')[0] || 'User';
    const userAvatar = userName.substring(0, 2).toUpperCase();
    
    const userData = {
      name: userName,
      email: userEmail,
      avatar: userAvatar
    };

    if (formData.email && formData.password) {
      onLogin(userData);
    } else {
      alert('Please enter both email and password');
    }
  };

  const handleSocialLogin = (provider) => {
    // Simulate social login user data
    const userData = {
      name: provider === 'Google' ? 'Google User' : 'Facebook User',
      email: `${provider.toLowerCase()}@example.com`,
      avatar: provider === 'Google' ? 'GU' : 'FU'
    };
    
    onLogin(userData);
  };

  return (
    <div className="login-page">

      {/* LEFT CONTAINER: LOGIN FORM */}
      <div className="login-left">
        <div className="login-content">
          
          <h1 className="login-title">SMART RECOVERY</h1>
          <p className="login-subtitle">Login your Account</p>
          <p className="welcome-text">Welcome back! Select method to login:</p>

          {/* SOCIAL LOGIN BUTTONS */}
          <div className="social-buttons">
            <button 
              type="button"
              className="btn social-btn google-btn"
              onClick={() => handleSocialLogin('Google')}
            >
              <i className="fab fa-google"></i> Google
            </button>
            <button 
              type="button"
              className="btn social-btn facebook-btn"
              onClick={() => handleSocialLogin('Facebook')}
            >
              <i className="fab fa-facebook-f"></i> Facebook
            </button>
          </div>
          
          <div className="separator">OR LOGIN WITH EMAIL</div>
          
          {/* EMAIL/PASSWORD FORM */}
          <form className="login-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              name="email"
              placeholder="Enter your Email" 
              value={formData.email}
              onChange={handleInputChange}
              required 
            />
            <input 
              type="password" 
              name="password"
              placeholder="Enter your Password" 
              value={formData.password}
              onChange={handleInputChange}
              required 
            />
            
            <div className="form-options">
                <label>
                    <input 
                      type="checkbox" 
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                    /> 
                    Keep Me Logged In
                </label>
                <a href="#" className="forgot-password">Forgot Password?</a>
            </div>
            
            <button type="submit" className="btn submit-btn">Log in</button>
          </form>

          {/* SIGN UP LINK */}
          <p className="signup-text">
            Don't have an account yet? <a href="#">Sign Up</a>
          </p>

        </div>
      </div>

      {/* RIGHT CONTAINER: MARKETING/ILLUSTRATION */}
      <div className="login-right">
        <div className="right-content">
          {/* Illustration Placeholder */}
          <div className="illustration-placeholder">
            <img src={bgImage} alt="Illustration" />
          </div>
          
          {/* FEATURE LIST */}
          <div className="right-features">
            <h2 className="feature-title">Connects with every application.</h2>
            <p className="feature-subtitle">Everything you need in an easily customizable dashboard.</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Login;