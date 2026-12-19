import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

function UserProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  return (
    <div>
      <Navbar user={user} />

      <div className="app-container">
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ textTransform: 'uppercase', textAlign: 'center', marginBottom: '20px' }}>
            <div className="profile-avatar" style={{ width: '80px', height: '80px', fontSize: '32px', margin: '0 auto 16px' }}>
              {user?.name ? user.name.charAt(0) : 'U'}
            </div>
            <h2 style={{ fontSize: '22px', color: '#fff' }}>{user?.name}</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{user?.role || 'User / Customer'}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '20px' }}>
            <div><strong style={{ color: 'var(--text-muted)' }}>Full Name:</strong> {user?.name}</div>
            <div><strong style={{ color: 'var(--text-muted)' }}>Email Address:</strong> {user?.email}</div>
            <div><strong style={{ color: 'var(--text-muted)' }}>Account Type:</strong> {user?.role || 'User'}</div>
          </div>

          <button className="btn btn-outline" style={{ width: '100%', marginTop: '24px' }} onClick={() => navigate('/dashboard')}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;