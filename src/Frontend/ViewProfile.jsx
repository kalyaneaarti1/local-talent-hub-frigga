import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';

function ViewProfile() {
  const [artists, setArtists] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    try {
      const res = await axios.get('https://mern-local-talent-hub-project.onrender.com/api/artists/all');
      setArtists(res.data);
    } catch (error) {
      console.error('Error fetching artists:', error);
    }
  };

  // Search & Category Filter Logic
  const filteredArtists = artists.filter((artist) => {
    const matchesSearch = 
      artist.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artist.skills?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      artist.category?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = 
      selectedCategory === 'All' || artist.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ backgroundColor: '#0d1117', minHeight: '100vh', color: '#fff' }}>
      <Navbar user={user} />

      <div className="app-container" style={{ maxWidth: '1100px', margin: '0 auto', padding: '30px 20px' }}>
        
        {/* Top Back Navigation */}
        <div style={{ marginBottom: '20px' }}>
          <button 
            onClick={() => navigate('/dashboard')}
            style={{
              backgroundColor: '#161b22',
              color: '#8b949e',
              border: '1px solid #30363d',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '13px'
            }}
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* Title Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ 
            fontSize: '32px', 
            fontWeight: '800', 
            background: 'linear-gradient(135deg, #f43f5e, #a855f7)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px'
          }}>
            🎨 Explore Available Local Artists
          </h1>
          <p style={{ color: '#8b949e', fontSize: '15px' }}>
            Discover and book talented singers, dancers, painters & photographers near you.
          </p>
        </div>

        {/* Search Bar & Category Filter Controls */}
        <div style={{ 
          backgroundColor: '#161b22', 
          padding: '20px', 
          borderRadius: '16px', 
          border: '1px solid #30363d', 
          marginBottom: '35px',
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          boxShadow: '0 8px 25px rgba(0,0,0,0.4)'
        }}>
          {/* Search Input Box */}
          <div style={{ flex: '1', minWidth: '260px' }}>
            <input 
              type="text" 
              placeholder="🔍 Search by artist name, skill, or category..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
            />
          </div>

          {/* Category Filter Dropdown */}
          <div style={{ width: '200px' }}>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                backgroundColor: '#0d1117',
                border: '1px solid #30363d',
                color: '#fff',
                padding: '12px 16px',
                borderRadius: '10px',
                fontSize: '14px',
                width: '100%',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All">All Categories</option>
              <option value="Painter">Painter</option>
              <option value="Singer">Singer</option>
              <option value="Dancer">Dancer</option>
              <option value="Musician">Musician</option>
              <option value="Photographer">Photographer</option>
            </select>
          </div>
        </div>

        {/* Artists Cards Grid */}
        {filteredArtists.length === 0 ? (
          <div style={{ backgroundColor: '#161b22', borderRadius: '16px', padding: '40px', textAlign: 'center', border: '1px solid #30363d' }}>
            <p style={{ color: '#8b949e', margin: 0, fontSize: '16px' }}>
              ❌ No artists found matching "{searchQuery}". Try searching with another keyword or category!
            </p>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
            gap: '24px' 
          }}>
            {filteredArtists.map((artist) => (
              <div 
                key={artist._id} 
                style={{ 
                  backgroundColor: '#161b22', 
                  borderRadius: '18px', 
                  padding: '24px', 
                  border: '1px solid #30363d',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between',
                  transition: 'transform 0.2s ease'
                }}
              >
                <div>
                  {/* Card Header: Name & Badge */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#fff', margin: 0 }}>
                      {artist.name}
                    </h3>
                    <span style={{ 
                      backgroundColor: 'rgba(168, 85, 247, 0.15)', 
                      color: '#c084fc', 
                      padding: '4px 12px', 
                      borderRadius: '20px', 
                      fontSize: '12px', 
                      fontWeight: '700',
                      border: '1px solid rgba(168, 85, 247, 0.3)'
                    }}>
                      {artist.category || 'Artist'}
                    </span>
                  </div>

                  {/* Bio */}
                  <p style={{ color: '#8b949e', fontSize: '13px', lineHeight: '1.5', marginBottom: '16px' }}>
                    {artist.bio || 'No bio available for this artist.'}
                  </p>

                  {/* Skills, Experience, Phone */}
                  <div style={{ borderTop: '1px solid #30363d', paddingTop: '14px', marginBottom: '18px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div><strong style={{ color: '#8b949e' }}>Skills:</strong> <span style={{ color: '#f0f6fc', fontWeight: '600' }}>{artist.skills || 'N/A'}</span></div>
                    <div><strong style={{ color: '#8b949e' }}>Experience:</strong> <span style={{ color: '#f0f6fc', fontWeight: '600' }}>{artist.experience ? `${artist.experience} Years` : 'N/A'}</span></div>
                    <div><strong style={{ color: '#8b949e' }}>Phone:</strong> <span style={{ color: '#f0f6fc', fontWeight: '600' }}>{artist.phone || 'N/A'}</span></div>
                  </div>
                </div>

                {/* Price & Book Action Button */}
                <div>
                  <div style={{ marginBottom: '14px', fontSize: '22px', fontWeight: '800', color: '#10b981' }}>
                    ₹{artist.price || '0'} <span style={{ fontSize: '12px', color: '#8b949e', fontWeight: '400' }}>/ event</span>
                  </div>

                  <button 
                    onClick={() => navigate('/bookartist', { state: { artist } })}
                    style={{
                      background: 'linear-gradient(135deg, #f43f5e, #a855f7)',
                      color: '#fff',
                      border: 'none',
                      padding: '12px 20px',
                      borderRadius: '10px',
                      fontWeight: '700',
                      fontSize: '14px',
                      cursor: 'pointer',
                      width: '100%',
                      boxShadow: '0 4px 15px rgba(244, 63, 94, 0.3)'
                    }}
                  >
                    Book Artist Now 🚀
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default ViewProfile;