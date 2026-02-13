import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppNavbar from "./Navbar";
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("currentUser", JSON.stringify(data.user));
        
        if (data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/home");
        }
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Server error. Is the backend running?");
    }
  };

  return (
    <div className="wireframe-container">
      <AppNavbar />

      <div className="wf-card">
        <h1 className="wf-title">Login</h1>
        
        {error && <div style={{color: 'red', textAlign: 'center'}}>{error}</div>}

        <div className="wf-field-group">
          <label>Username (Try 'admin' or 'user')</label>
          <input 
            type="text" 
            name="username"
            className="wf-input"
            value={formData.username}
            onChange={handleChange}
          />
        </div>

        <div className="wf-field-group">
          <label>Password (Try '123')</label>
          <input 
            type="password" 
            name="password"
            className="wf-input"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <div className="wf-actions">
          <button className="wf-btn-login" onClick={handleLogin}>Login</button>
        </div>

        <div className="wf-footer-link">
          <p>Need an account? <Link to="/signup">Sign up</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;