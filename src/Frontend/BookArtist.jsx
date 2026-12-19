import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';

function BookArtist() {
  const location = useLocation();
  const navigate = useNavigate();
  const artist = location.state?.artist;

  const [eventType, setEventType] = useState('Wedding');
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');

  const user = JSON.parse(localStorage.getItem('user'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login first!');
      return navigate('/login');
    }

    const bookingData = {
      userId: user.id || user._id,
      userName: user.name,
      userEmail: user.email,
      artistId: artist._id,
      artistName: artist.name,
      artistEmail: artist.email,
      eventType,
      eventDate,
      message,
      status: 'Pending'
    };

    try {
      await axios.post('https://mern-local-talent-hub-project.onrender.com/api/bookings/create', bookingData);
      alert('Booking request sent successfully! 🎉');
      navigate('/dashboard');
    } catch (error) {
      console.error('Booking error:', error);
      alert('Failed to send booking request.');
    }
  };

  if (!artist) {
    return (
      <div style={{ backgroundColor: '#0d1117', minHeight: '100vh', color: '#fff' }}>
        <Navbar user={user} />
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>No artist selected!</h2>
          <button 
            onClick={() => navigate('/viewprofile')}
            style={{
              backgroundColor: '#161b22',
              color: '#fff',
              border: '1px solid #30363d',
              padding: '10px 20px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginTop: '16px'
            }}
          >
            ← Back to Artists
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#0d1117', minHeight: '100vh' }}>
      <Navbar user={user} />

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: '40px 20px' 
      }}>
        <div style={{ 
          width: '100%', 
          maxWidth: '480px', 
          backgroundColor: '#161b22', 
          border: '1px solid #30363d', 
          borderRadius: '20px', 
          padding: '36px 32px', 
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)' 
        }}>
          {/* Back Button */}
          <button 
            onClick={() => navigate('/viewprofile')}
            style={{
              backgroundColor: 'transparent',
              color: '#8b949e',
              border: '1px solid #30363d',
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '13px',
              cursor: 'pointer',
              marginBottom: '20px',
              fontWeight: '600'
            }}
          >
            ← Back to Artists
          </button>

          {/* Badge */}
          <div style={{ marginBottom: '12px' }}>
            <span style={{
              backgroundColor: 'rgba(244, 63, 94, 0.15)',
              color: '#f43f5e',
              padding: '4px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '700',
              border: '1px solid rgba(244, 63, 94, 0.3)'
            }}>
              📅 Event Booking
            </span>
          </div>

          <h2 style={{ 
            fontSize: '26px', 
            fontWeight: '800', 
            background: 'linear-gradient(135deg, #f43f5e, #a855f7)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            marginBottom: '6px'
          }}>
            Book {artist.name}
          </h2>
          <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '24px' }}>
            Category: <strong style={{ color: '#c084fc' }}>{artist.category || 'Artist'}</strong>
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '8px' }}>
                🎉 Event Type
              </label>
              <select 
                value={eventType} 
                onChange={(e) => setEventType(e.target.value)}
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
              >
                <option value="Wedding">Wedding</option>
                <option value="Birthday Party">Birthday Party</option>
                <option value="Corporate Event">Corporate Event</option>
                <option value="Concert">Concert / Stage Show</option>
                <option value="Private Function">Private Function</option>
              </select>
            </div>

            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '8px' }}>
                📅 Event Date
              </label>
              <input 
                type="date" 
                required 
                value={eventDate} 
                onChange={(e) => setEventDate(e.target.value)}
                style={{
                  backgroundColor: '#0d1117',
                  border: '1px solid #30363d',
                  color: '#fff',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  width: '100%',
                  outline: 'none',
                  colorScheme: 'dark'
                }}
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#8b949e', marginBottom: '8px' }}>
                💬 Message / Special Requirements
              </label>
              <textarea 
                rows="3" 
                placeholder="Tell artist about timing, venue location, etc."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{
                  backgroundColor: '#0d1117',
                  border: '1px solid #30363d',
                  color: '#fff',
                  padding: '12px 16px',
                  borderRadius: '10px',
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
                background: 'linear-gradient(135deg, #10b981, #059669)',
                color: '#fff',
                border: 'none',
                padding: '14px 24px',
                borderRadius: '10px',
                fontWeight: '700',
                fontSize: '15px',
                cursor: 'pointer',
                width: '100%',
                boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
              }}
            >
              Confirm & Send Booking Request 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default BookArtist;