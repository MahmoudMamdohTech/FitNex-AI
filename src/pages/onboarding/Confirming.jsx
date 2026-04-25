import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LOADING_MESSAGES = [
  "Confirming plan...",
  "Generating optimal macros...",
  "Allocating personalized diet constraints...",
  "Finalizing dashboard..."
];

const Confirming = () => {
  const navigate = useNavigate();
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    // Cycle through messages every 600ms
    const messageInterval = setInterval(() => {
      setMessageIndex(prev => {
        if (prev < LOADING_MESSAGES.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 900);

    // Route to dashboard after 3.6 seconds (giving enough time to cycle text)
    const routingTimeout = setTimeout(() => {
      navigate('/dashboard');
    }, 3600);

    return () => {
      clearInterval(messageInterval);
      clearTimeout(routingTimeout);
    };
  }, [navigate]);

  return (
    <main className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', maxWidth: '440px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        
        {/* Simple Neon Pulse Core */}
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'rgba(57, 255, 20, 0.2)',
          border: '2px solid #39ff14',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 1.5s infinite ease-in-out'
        }}>
          <span className="material-symbols-outlined" style={{ color: '#39ff14', fontSize: '32px', animation: 'spin 2s linear infinite' }}>
            sync
          </span>
        </div>

        <h2 style={{ fontSize: '26px', fontWeight: '800', margin: '0' }}>Crafting Your Plan</h2>
        
        {/* Sequential Text Loader */}
        <p style={{ color: '#39ff14', fontSize: '15px', minHeight: '22px', fontWeight: '600', letterSpacing: '0.5px' }}>
          {LOADING_MESSAGES[messageIndex]}
        </p>
        
      </div>
    </main>
  );
};

export default Confirming;
