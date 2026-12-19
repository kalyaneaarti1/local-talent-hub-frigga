import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ArtistRegistration.css'; // 👈 CSS Import जोडले आहे

function ArtistRegistration() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 👈 इथे role: 'artist' Explicitly पाठवला आहे
      await axios.post('https://mern-local-talent-hub-project.onrender.com/api/auth/register-artist', {
        ...formData,
        role: 'artist'
      });
      alert('Artist Account Created Successfully! Please login ✨');
      navigate('/login');
    } catch (error) {
      console.error('Registration Error:', error);
      alert('Registration Failed: ' + (error.response?.data?.message || 'Server error'));
    }
  };

  return (
    <div className="auth-bg-wrapper">
      <div className="auth-card">
        {/* Decorative Tag */}
        <div style={{ marginBottom: '16px' }}>
          <span style={{
            backgroundColor: 'rgba(244, 63, 94, 0.15)',
            color: '#f43f5e',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '700',
            border: '1px solid rgba(244, 63, 94, 0.3)'
          }}>
            🎨 Artist Registration
          </span>
        </div>

        <h2 className="meesho-title">Join as an Artist</h2>
        <p className="meesho-subtitle">Showcase your skills & get direct booking orders</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>🎨 Full Name / Stage Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-control-glow"
              placeholder="Enter your full name" 
              required 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>✉️ Business Email Address</label>
            <input 
              type="email" 
              name="email" 
              className="form-control-glow"
              placeholder="artist@example.com" 
              required 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>🔑 Password</label>
            <input 
              type="password" 
              name="password" 
              className="form-control-glow"
              placeholder="Create strong password" 
              required 
              onChange={handleChange} 
            />
          </div>

          <button type="submit" className="btn-meesho-gradient">
            Register as Artist 🚀
          </button>
        </form>

        <div style={{ marginTop: '24px', fontSize: '14px', color: '#8b949e', borderTop: '1px solid #30363d', paddingTop: '18px' }}>
          Already registered?{' '}
          <span 
            onClick={() => navigate('/login')} 
            style={{ color: '#f43f5e', cursor: 'pointer', fontWeight: '700' }}
          >
            Sign In here
          </span>
        </div>
      </div>
    </div>
  );
}

export default ArtistRegistration;