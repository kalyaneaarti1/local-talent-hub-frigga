import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function UserRegistration() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // जर register-user कामाला नसेल, तर /api/auth/register ट्राय कर
      await axios.post('https://mern-local-talent-hub-project.onrender.com/api/auth/register', formData);
      alert('Registration Successful! Please login now ✨');
      navigate('/login');
    } catch (error) {
      console.error('Registration Error:', error);
      
      // जर /api/auth/register 404 देईल तर आपण जुना रूटही चेक करू
      if (error.response && error.response.status === 404) {
        try {
          await axios.post('https://mern-local-talent-hub-project.onrender.com/api/auth/register-user', formData);
          alert('Registration Successful! Please login now ✨');
          return navigate('/login');
        } catch (err2) {
          alert('Backend API Route सापडला नाही (404 Error). कृपया server.js मधील Route चेक करा.');
          return;
        }
      }

      alert('Registration Failed: ' + (error.response?.data?.message || 'Server error'));
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#0d1117', 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: '40px 20px' 
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '450px', 
        backgroundColor: '#161b22', 
        border: '1px solid #30363d', 
        borderRadius: '20px', 
        padding: '36px 32px', 
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)', 
        textAlign: 'center' 
      }}>
        {/* Badge */}
        <div style={{ marginBottom: '16px' }}>
          <span style={{
            backgroundColor: 'rgba(168, 85, 247, 0.15)',
            color: '#c084fc',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '700',
            border: '1px solid rgba(168, 85, 247, 0.3)'
          }}>
            👤 Customer Registration
          </span>
        </div>

        <h2 style={{ 
          fontSize: '28px', 
          fontWeight: '800', 
          background: 'linear-gradient(135deg, #f43f5e, #a855f7)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          marginBottom: '6px'
        }}>
          Create User Account
        </h2>
        <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '28px' }}>
          Join us to discover & book local artists easily
        </p>

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '8px' }}>
              👤 Full Name
            </label>
            <input 
              type="text" 
              name="name" 
              style={{
                backgroundColor: '#0d1117',
                border: '1px solid #30363d',
                color: '#fff',
                padding: '12px 16px',
                borderRadius: '10px',
                fontSize: '14px',
                width: '100%',
                outline: 'none'
              }}
              placeholder="Enter your full name" 
              required 
              onChange={handleChange} 
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '8px' }}>
              ✉️ Email Address
            </label>
            <input 
              type="email" 
              name="email" 
              style={{
                backgroundColor: '#0d1117',
                border: '1px solid #30363d',
                color: '#fff',
                padding: '12px 16px',
                borderRadius: '10px',
                fontSize: '14px',
                width: '100%',
                outline: 'none'
              }}
              placeholder="name@example.com" 
              required 
              onChange={handleChange} 
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '8px' }}>
              🔑 Password
            </label>
            <input 
              type="password" 
              name="password" 
              style={{
                backgroundColor: '#0d1117',
                border: '1px solid #30363d',
                color: '#fff',
                padding: '12px 16px',
                borderRadius: '10px',
                fontSize: '14px',
                width: '100%',
                outline: 'none'
              }}
              placeholder="Create strong password" 
              required 
              onChange={handleChange} 
            />
          </div>

          <button 
            type="submit" 
            style={{
              background: 'linear-gradient(135deg, #f43f5e, #a855f7)',
              color: '#fff',
              border: 'none',
              padding: '14px 24px',
              borderRadius: '10px',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              width: '100%',
              boxShadow: '0 4px 15px rgba(244, 63, 94, 0.3)'
            }}
          >
            Register as Customer 🎉
          </button>
        </form>

        <div style={{ marginTop: '24px', fontSize: '14px', color: '#8b949e', borderTop: '1px solid #30363d', paddingTop: '18px' }}>
          Already have an account?{' '}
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

export default UserRegistration;