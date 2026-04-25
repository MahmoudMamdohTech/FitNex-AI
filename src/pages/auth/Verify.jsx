import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

const Verify = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputs = useRef([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // digits only
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Auto-advance to next field
    if (value && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = pasted.split('');
    setOtp([...newOtp, ...Array(6 - newOtp.length).fill('')]);
    inputs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 6) {
      setError('Please enter the full 6-digit code.');
      return;
    }
    
    if (!user || !user.email) {
      setError('Session expired. Please log in again.');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      await authService.verifyOTP(user.email, code);
      navigate('/setup');
    } catch (err) {
      setOtp(['', '', '', '', '', '']); // Clear the boxes on fail
      inputs.current[0]?.focus();
      setError(err.message || 'Invalid code.');
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <main className="auth-main" style={{ marginTop: '5rem' }}>
        <div className="auth-card">
          {/* Icon */}
          <div style={{ textAlign: 'center', marginBottom: '8px' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'rgba(57,255,20,0.12)', border: '2px solid rgba(57,255,20,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px',
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#39ff14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '28px', height: '28px' }}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.95 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 4 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
          </div>

          <h1 className="auth-card-title">Verify Your Email</h1>
          <p className="auth-card-subtitle">
            Enter the 6-digit code sent to your email address.
          </p>

          <form onSubmit={handleVerify} noValidate>
            {error && (
              <div style={{ color: '#ff4444', marginBottom: '1rem', fontSize: '14px', padding: '10px', background: 'rgba(255,68,68,0.1)', borderRadius: '8px', border: '1px solid rgba(255,68,68,0.3)' }}>
                {error}
              </div>
            )}

            {/* OTP Inputs */}
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', margin: '24px 0' }} onPaste={handlePaste}>
              {otp.map((digit, i) => (
                <input
                  key={i}
                  ref={el => inputs.current[i] = el}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleChange(i, e.target.value)}
                  onKeyDown={e => handleKeyDown(i, e)}
                  style={{
                    width: '48px', height: '56px',
                    textAlign: 'center', fontSize: '22px', fontWeight: 'bold',
                    background: 'var(--bg-input)',
                    border: `2px solid ${digit ? '#39ff14' : 'rgba(255,255,255,0.15)'}`,
                    borderRadius: '10px', color: 'white',
                    outline: 'none', transition: 'border-color 0.2s',
                    fontFamily: 'Inter, sans-serif',
                  }}
                />
              ))}
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Verifying...' : 'VERIFY CODE'}
            </button>
          </form>

          <div className="auth-divider"></div>
          <p className="auth-switch" style={{ cursor: 'pointer' }}>
            Didn't receive a code?{' '}
            <span
              style={{ color: '#39ff14', fontWeight: '600', cursor: 'pointer' }}
              onClick={() => alert('Code resent! (demo)')}
            >
              Resend →
            </span>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Verify;
