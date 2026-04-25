import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError(null);

    const terms = document.getElementById('terms');
    if (terms && !terms.checked) {
      setError("Please agree to the Terms & Conditions");
      setLoading(false);
      return;
    }

    try {
      await signup(username, email, password);
      navigate('/setup');
    } catch (err) {
      setError(err.message || "Error signing up. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <main className="auth-main" style={{ marginTop: '5rem' }}>
        <div className="auth-card">
          <h1 className="auth-card-title">Create Account</h1>
          <p className="auth-card-subtitle">Join us and start your fitness journey.</p>

          <form onSubmit={handleSignup} noValidate>
            {error && (
              <div style={{ color: '#ff4444', marginBottom: '1rem', fontSize: '14px', padding: '10px', background: 'rgba(255,68,68,0.1)', borderRadius: '8px', border: '1px solid rgba(255,68,68,0.3)' }}>
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <div className="input-wrapper">
                <input
                  className="form-input"
                  type="text"
                  id="username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Username"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <input
                  className="form-input"
                  type="email"
                  id="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-wrapper">
                <input
                  className="form-input"
                  type="password"
                  id="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Min. 8 characters + symbol"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
              <div className="input-wrapper">
                <input
                  className="form-input"
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <label className="checkbox-label" style={{ marginBottom: '1rem' }}>
                <input type="checkbox" id="terms" required />
                I agree to the Terms &amp; Conditions
              </label>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Creating account...' : 'SIGN UP'}
            </button>
          </form>

          <div className="auth-divider"></div>
          <p className="auth-switch">Already have an account? <Link to="/login">Log In →</Link></p>
        </div>
      </main>
    </div>
  );
};

export default Signup;
