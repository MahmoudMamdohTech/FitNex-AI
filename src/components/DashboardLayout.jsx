import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const displayName = user?.name || 'User';
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=39ff14&color=000`;

  return (
    <div className="flex h-screen w-full overflow-hidden" style={{ background: '#0a1a0a', color: 'white', fontFamily: 'Inter, sans-serif' }}>
      {/* Sidebar Overlay for Mobile */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-10 lg:hidden" 
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-20 flex flex-col w-64 h-full flex-shrink-0 transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
        style={{ borderRight: '1px solid #283928', background: '#111811' }}
      >
        <div className="flex flex-col h-full justify-between p-6">
          <div className="flex flex-col gap-8">
            {/* User info */}
            <div className="flex gap-3 items-center">
              <div
                className="rounded-full flex-shrink-0"
                style={{
                  width: '48px',
                  height: '48px',
                  backgroundImage: `url("${avatarUrl}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  border: '2px solid #39ff14',
                }}
              ></div>
              <div className="flex flex-col">
                <h1 style={{ color: 'white', fontSize: '16px', fontWeight: 'bold', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {displayName}
                </h1>
                <p style={{ color: 'rgba(57,255,20,0.8)', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Pro Member</p>
              </div>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col gap-2">
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 transition-all"
                style={{ padding: '12px 16px', borderRadius: '8px', background: 'rgba(57,255,20,0.15)', border: '1px solid rgba(57,255,20,0.25)' }}
              >
                <span className="material-symbols-outlined" style={{ color: '#39ff14' }}>dashboard</span>
                <p style={{ color: 'white', fontSize: '14px', fontWeight: '500' }}>Dashboard</p>
              </Link>
              <Link
                to="/setup"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 transition-all"
                style={{ padding: '12px 16px', borderRadius: '8px' }}
                onMouseEnter={e => e.currentTarget.style.background = '#283928'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <span className="material-symbols-outlined" style={{ color: '#9cba9c' }}>settings</span>
                <p style={{ color: '#9cba9c', fontSize: '14px', fontWeight: '500' }}>Preferences</p>
              </Link>
            </nav>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full transition-colors"
            style={{ padding: '8px 16px', borderRadius: '8px', color: '#9cba9c', fontSize: '14px', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(248,113,113,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#9cba9c'; e.currentTarget.style.background = 'transparent'; }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>logout</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto" style={{ background: '#0a1a0a' }}>
        {/* Mobile Header */}
        <header
          className="lg:hidden flex items-center justify-between sticky top-0 z-20"
          style={{ padding: '16px', background: '#111811', borderBottom: '1px solid #283928' }}
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ color: '#39ff14' }}>bolt</span>
            <h1 style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>FitNex AI</h1>
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}>
            <span className="material-symbols-outlined">menu</span>
          </button>
        </header>

        <div style={{ maxWidth: '1600px', margin: '0 auto', width: '100%', padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
