import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';

function ArtistProfile() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [artistData, setArtistData] = useState({
    category: '',
    skills: '',
    experience: '',
    price: '',
    phone: '',
    bio: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      fetchArtistData(userData.email);
      fetchBookings(userData.email);
    }
  }, [navigate]);

  const fetchArtistData = async (email) => {
    try {
      const res = await axios.get(`https://mern-local-talent-hub-project.onrender.com/api/artists/profile/${email}`);
      if (res.data) {
        setArtistData(res.data);
      }
    } catch (error) {
      console.error('Error fetching artist data:', error);
    }
  };

  const fetchBookings = async (email) => {
    try {
      const res = await axios.get(`https://mern-local-talent-hub-project.onrender.com/api/bookings/artist/${email}`);
      setBookings(res.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await axios.put(`https://mern-local-talent-hub-project.onrender.com/api/bookings/status/${bookingId}`, { status: newStatus });
      alert(`Booking request ${newStatus}!`);
      fetchBookings(user.email);
    } catch (error) {
      alert('Failed to update booking status');
    }
  };

  const handleChange = (e) => {
    setArtistData({ ...artistData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://mern-local-talent-hub-project.onrender.com/api/artists/update-profile', {
        email: user.email,
        name: user.name,
        ...artistData
      });
      alert('Profile updated successfully! 🎉');
    } catch (error) {
      alert('Failed to update profile');
    }
  };

  return (
    <div style={{ backgroundColor: '#0d1117', minHeight: '100vh', color: '#fff' }}>
      <Navbar user={user} />

      <div className="app-container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '30px 20px' }}>
        
        {/* Banner Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #161b22 0%, #21262d 100%)', 
          borderRadius: '20px', 
          padding: '28px 32px', 
          border: '1px solid #30363d',
          marginBottom: '30px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
        }}>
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
            🎨 Artist Dashboard
          </span>
          <h1 style={{ 
            fontSize: '28px', 
            fontWeight: '800', 
            background: 'linear-gradient(135deg, #f43f5e, #a855f7)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            marginBottom: '4px'
          }}>
            Welcome, {user?.name}! 👋
          </h1>
          <p style={{ color: '#8b949e', fontSize: '14px', margin: 0 }}>
            📧 {user?.email}
          </p>
        </div>

        {/* Booking Requests Section */}
        <div style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '18px', color: '#f0f6fc' }}>
            📥 Booking Requests Received ({bookings.length})
          </h3>

          {bookings.length === 0 ? (
            <div style={{ backgroundColor: '#161b22', borderRadius: '16px', padding: '30px', textAlign: 'center', border: '1px solid #30363d' }}>
              <p style={{ color: '#8b949e', margin: 0 }}>No booking requests received yet.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '20px' }}>
              {bookings.map((item) => (
                <div key={item._id} style={{ 
                  backgroundColor: '#161b22', 
                  borderRadius: '16px', 
                  padding: '20px', 
                  border: '1px solid #30363d',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between'
                }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#fff', margin: 0 }}>{item.userName}</h4>
                      <span style={{ 
                        padding: '3px 10px', 
                        borderRadius: '12px', 
                        fontSize: '11px', 
                        fontWeight: '700',
                        backgroundColor: item.status === 'Accepted' ? 'rgba(16, 185, 129, 0.15)' : item.status === 'Rejected' ? 'rgba(239, 68, 68, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                        color: item.status === 'Accepted' ? '#34d399' : item.status === 'Rejected' ? '#f87171' : '#fbbf24',
                        border: `1px solid ${item.status === 'Accepted' ? 'rgba(16, 185, 129, 0.3)' : item.status === 'Rejected' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
                      }}>
                        {item.status || 'Pending'}
                      </span>
                    </div>

                    <p style={{ color: '#8b949e', fontSize: '13px', marginBottom: '12px' }}>✉️ {item.userEmail}</p>

                    <div style={{ borderTop: '1px solid #30363d', paddingTop: '10px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div><strong style={{ color: '#8b949e' }}>Event:</strong> <span style={{ color: '#f0f6fc' }}>{item.eventType}</span></div>
                      <div><strong style={{ color: '#8b949e' }}>Date:</strong> <span style={{ color: '#f0f6fc' }}>{item.eventDate}</span></div>
                    </div>

                    {item.message && (
                      <div style={{ backgroundColor: '#0d1117', padding: '10px', borderRadius: '8px', fontSize: '12px', color: '#c084fc', marginTop: '12px' }}>
                        "{item.message}"
                      </div>
                    )}
                  </div>

                  {/* Accept / Reject Action Buttons */}
                  <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                    <button 
                      onClick={() => handleStatusUpdate(item._id, 'Accepted')}
                      style={{
                        flex: 1,
                        backgroundColor: '#10b981',
                        color: '#fff',
                        border: 'none',
                        padding: '8px',
                        borderRadius: '8px',
                        fontWeight: '700',
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      Accept ✓
                    </button>
                    <button 
                      onClick={() => handleStatusUpdate(item._id, 'Rejected')}
                      style={{
                        flex: 1,
                        backgroundColor: '#ef4444',
                        color: '#fff',
                        border: 'none',
                        padding: '8px',
                        borderRadius: '8px',
                        fontWeight: '700',
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      Reject ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Edit Profile Section */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ 
            width: '100%', 
            maxWidth: '550px', 
            backgroundColor: '#161b22', 
            border: '1px solid #30363d', 
            borderRadius: '20px', 
            padding: '32px', 
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)' 
          }}>
            <h3 style={{ 
              fontSize: '22px', 
              fontWeight: '800', 
              background: 'linear-gradient(135deg, #f43f5e, #a855f7)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              marginBottom: '20px',
              textAlign: 'center'
            }}>
              ⚙️ Edit Profile Details
            </h3>

            <form onSubmit={handleSaveProfile}>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '6px' }}>
                  Category
                </label>
                <select 
                  name="category" 
                  value={artistData.category} 
                  onChange={handleChange}
                  style={{
                    backgroundColor: '#0d1117',
                    border: '1px solid #30363d',
                    color: '#fff',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    width: '100%',
                    outline: 'none'
                  }}
                >
                  <option value="">Select Category</option>
                  <option value="Painter">Painter</option>
                  <option value="Singer">Singer</option>
                  <option value="Dancer">Dancer</option>
                  <option value="Musician">Musician</option>
                  <option value="Photographer">Photographer</option>
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '6px' }}>
                  Skills
                </label>
                <input 
                  type="text" 
                  name="skills" 
                  value={artistData.skills} 
                  onChange={handleChange}
                  placeholder="e.g. Sketching, Oil Painting"
                  style={{
                    backgroundColor: '#0d1117',
                    border: '1px solid #30363d',
                    color: '#fff',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    width: '100%',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '6px' }}>
                    Experience (Years)
                  </label>
                  <input 
                    type="number" 
                    name="experience" 
                    value={artistData.experience} 
                    onChange={handleChange}
                    placeholder="2"
                    style={{
                      backgroundColor: '#0d1117',
                      border: '1px solid #30363d',
                      color: '#fff',
                      padding: '12px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      width: '100%',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '6px' }}>
                    Price (₹)
                  </label>
                  <input 
                    type="number" 
                    name="price" 
                    value={artistData.price} 
                    onChange={handleChange}
                    placeholder="1000"
                    style={{
                      backgroundColor: '#0d1117',
                      border: '1px solid #30363d',
                      color: '#fff',
                      padding: '12px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      width: '100%',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '6px' }}>
                  Phone Number
                </label>
                <input 
                  type="text" 
                  name="phone" 
                  value={artistData.phone} 
                  onChange={handleChange}
                  placeholder="9028243954"
                  style={{
                    backgroundColor: '#0d1117',
                    border: '1px solid #30363d',
                    color: '#fff',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    width: '100%',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '6px' }}>
                  Bio / Description
                </label>
                <textarea 
                  rows="3" 
                  name="bio" 
                  value={artistData.bio} 
                  onChange={handleChange}
                  placeholder="Tell clients about yourself..."
                  style={{
                    backgroundColor: '#0d1117',
                    border: '1px solid #30363d',
                    color: '#fff',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    width: '100%',
                    outline: 'none',
                    resize: 'none'
                  }}
                />
              </div>

              <button 
                type="submit" 
                style={{
                  background: 'linear-gradient(135deg, #f43f5e, #a855f7)',
                  color: '#fff',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '10px',
                  fontWeight: '700',
                  fontSize: '15px',
                  cursor: 'pointer',
                  width: '100%',
                  boxShadow: '0 4px 15px rgba(244, 63, 94, 0.3)'
                }}
              >
                Save Profile Details ✨
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ArtistProfile;