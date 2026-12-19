import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Navbar({ user }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const firstLetter = user && user.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <nav className="navbar">
      {/* Logo */}
      <div 
        onClick={() => navigate(user?.role === 'artist' ? '/artistprofile' : '/dashboard')}
        className="brand-logo"
      >
        <span style={{ fontSize: '24px' }}>🛍️</span>
        <span className="meesho-title" style={{ fontSize: '22px', marginBottom: 0 }}>
          LocalTalentHub
        </span>
      </div>

      {/* User Info & Profile Icon */}
      <div className="nav-profile-section">
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#f0f6fc' }}>
            {user?.name || 'Guest User'}
          </div>
          <div style={{ fontSize: '11px', color: '#8b949e', textTransform: 'capitalize' }}>
            {user?.role || 'User'} Account
          </div>
        </div>

        {/* Profile Circle Icon */}
        <div 
          onClick={() => setShowDropdown(!showDropdown)}
          className="profile-avatar"
        >
          {firstLetter}
        </div>

        {/* Dropdown Menu */}
        {showDropdown && (
          <div className="dropdown-menu">
            <button 
              onClick={handleLogout}
              className="dropdown-item"
              style={{ color: '#ef4444', fontWeight: '700' }}
            >
              🚪 Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;