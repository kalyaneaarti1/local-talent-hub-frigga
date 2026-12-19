import React from 'react';
import { useNavigate } from 'react-router-dom';

function SelectRole() {
  const navigate = useNavigate();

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
            🛍️ Welcome to Marketplace
          </span>
        </div>

        {/* Title */}
        <h1 style={{ 
          fontSize: '30px', 
          fontWeight: '800', 
          background: 'linear-gradient(135deg, #f43f5e, #a855f7)', 
          WebkitBackgroundClip: 'text', 
          WebkitTextFillColor: 'transparent',
          marginBottom: '8px'
        }}>
          LocalTalentHub
        </h1>
        <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '32px' }}>
          Discover, Showcase & Connect Local Talent
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <button 
            onClick={() => navigate('/register')}
            style={{
              background: 'linear-gradient(135deg, #f43f5e, #e11d48)',
              color: '#fff',
              border: 'none',
              padding: '14px 20px',
              borderRadius: '10px',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              width: '100%',
              boxShadow: '0 4px 15px rgba(244, 63, 94, 0.3)'
            }}
          >
            👤 User Registration
          </button>

          <button 
            onClick={() => navigate('/artistregister')}
            style={{
              background: 'linear-gradient(135deg, #a855f7, #9333ea)',
              color: '#fff',
              border: 'none',
              padding: '14px 20px',
              borderRadius: '10px',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              width: '100%',
              boxShadow: '0 4px 15px rgba(168, 85, 247, 0.3)'
            }}
          >
            🎨 Artist Registration
          </button>

          <button 
            onClick={() => navigate('/login')}
            style={{
              backgroundColor: 'transparent',
              color: '#f0f6fc',
              border: '1px solid #30363d',
              padding: '14px 20px',
              borderRadius: '10px',
              fontWeight: '700',
              fontSize: '15px',
              cursor: 'pointer',
              width: '100%',
              marginTop: '6px'
            }}
          >
            🔑 Login to Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default SelectRole;