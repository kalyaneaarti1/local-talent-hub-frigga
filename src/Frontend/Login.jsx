import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://mern-local-talent-hub-project.onrender.com/api/auth/login', { email, password });
      localStorage.setItem('user', JSON.stringify(res.data.user));
      alert('Login Successful! Welcome back 🎉');
      
      if (res.data.user.role === 'artist') {
        navigate('/artistprofile');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      alert('Invalid Email or Password');
    }
  };

  return (
    <div className="auth-bg-wrapper">
      <div className="auth-card">
        {/* Decorative Badge */}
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
            🛍️ LocalTalentHub
          </span>
        </div>

        <h2 className="meesho-title">Welcome Back!</h2>
        <p className="meesho-subtitle">Log in to book talented artists & manage orders</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>✉️ Email Address</label>
            <input 
              type="email" 
              className="form-control-glow"
              placeholder="name@example.com" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>

          <div className="form-group">
            <label>🔒 Password</label>
            <input 
              type="password" 
              className="form-control-glow"
              placeholder="••••••••" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <button type="submit" className="btn-meesho-gradient">
            Login Now →
          </button>
        </form>

        <div style={{ marginTop: '24px', fontSize: '14px', color: '#8b949e', borderTop: '1px solid #30363d', paddingTop: '18px' }}>
          Don't have an account?{' '}
          <span 
            onClick={() => navigate('/register')} 
            style={{ color: '#f43f5e', cursor: 'pointer', fontWeight: '700' }}
          >
            Create Free Account
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;