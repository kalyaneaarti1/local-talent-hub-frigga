import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';

function UserDashboard() {
  const [user, setUser] = useState(null);
  const [myBookings, setMyBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      fetchUserBookings(userData.email);
    }
  }, [navigate]);

  const fetchUserBookings = async (email) => {
    try {
      const res = await axios.get(`https://mern-local-talent-hub-project.onrender.com/api/bookings/user/${email}`);
      setMyBookings(res.data);
    } catch (error) {
      console.error('Error fetching user bookings:', error);
    }
  };

  return (
    <div style={{ backgroundColor: '#0d1117', minHeight: '100vh' }}>
      <Navbar user={user} />

      <div className="app-container">
        {/* Banner Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #161b22 0%, #21262d 100%)', 
          borderRadius: '20px', 
          padding: '32px 36px', 
          border: '1px solid #30363d',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '35px',
          boxShadow: '0 10px 30px -5px rgba(0,0,0,0.5)'
        }}>
          <div>
            <span style={{ 
              backgroundColor: 'rgba(244, 63, 94, 0.15)', 
              color: '#f43f5e', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '12px', 
              fontWeight: '700',
              border: '1px solid rgba(244, 63, 94, 0.3)',
              display: 'inline-block',
              marginBottom: '10px'
            }}>
              🔥 Local Talent Marketplace
            </span>
            <h1 className="meesho-title">Welcome, {user?.name}! 👋</h1>
            <p style={{ color: '#8b949e', fontSize: '15px', margin: 0 }}>
              Book top painters, singers, and performers directly for your events.
            </p>
          </div>
          <button className="btn-meesho" style={{ width: 'auto' }} onClick={() => navigate('/viewprofile')}>
            🔍 Browse Artists
          </button>
        </div>

        {/* Booking Requests Grid */}
        <div>
          <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#f0f6fc', marginBottom: '20px' }}>
            📋 My Booking Orders ({myBookings.length})
          </h3>

          {myBookings.length === 0 ? (
            <div style={{ backgroundColor: '#161b22', borderRadius: '16px', padding: '40px', textAlign: 'center', border: '1px solid #30363d' }}>
              <p style={{ color: '#8b949e', margin: 0 }}>No bookings found. Start booking local artists today!</p>
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
              gap: '24px', 
              width: '100%' 
            }}>
              {myBookings.map((item) => (
                <div 
                  key={item._id} 
                  style={{ 
                    backgroundColor: '#161b22', 
                    borderRadius: '18px', 
                    padding: '24px', 
                    border: '1px solid #30363d',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
                    display: 'flex',
                    flexDirection: 'column',
                    justify: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <h4 style={{ fontSize: '18px', fontWeight: '700', color: '#fff', margin: 0 }}>
                        {item.artistName}
                      </h4>
                      <span style={{ 
                        padding: '4px 12px', 
                        borderRadius: '20px', 
                        fontSize: '12px', 
                        fontWeight: '700',
                        backgroundColor: item.status === 'Accepted' ? 'rgba(16, 185, 129, 0.15)' : item.status === 'Rejected' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                        color: item.status === 'Accepted' ? '#34d399' : item.status === 'Rejected' ? '#f87171' : '#fbbf24',
                        border: `1px solid ${item.status === 'Accepted' ? 'rgba(16, 185, 129, 0.3)' : item.status === 'Rejected' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                      }}>
                        ● {item.status || 'Pending'}
                      </span>
                    </div>

                    <p style={{ color: '#8b949e', fontSize: '13px', marginBottom: '16px' }}>
                      ✉️ {item.artistEmail}
                    </p>

                    <div style={{ borderTop: '1px solid #30363d', paddingTop: '14px', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div>
                        <strong style={{ color: '#8b949e' }}>Event:</strong> <span style={{ color: '#f0f6fc', fontWeight: '600' }}>{item.eventType}</span>
                      </div>
                      <div>
                        <strong style={{ color: '#8b949e' }}>Date:</strong> <span style={{ color: '#f0f6fc', fontWeight: '600' }}>{item.eventDate}</span>
                      </div>
                    </div>

                    {item.message && (
                      <div style={{ 
                        backgroundColor: '#0d1117', 
                        padding: '12px', 
                        borderRadius: '10px', 
                        fontSize: '13px', 
                        color: '#c084fc', 
                        marginTop: '14px',
                        border: '1px solid #21262d'
                      }}>
                        "{item.message}"
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default UserDashboard;