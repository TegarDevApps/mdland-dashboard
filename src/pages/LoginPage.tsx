import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@mdland.co.id');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [focused, setFocused] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setError('');
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    const ok = await login(email, password);
    if (!ok) setError('Invalid credentials');
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: '#0B1426',
      overflow: 'hidden',
    }}>
      {/* Left — branding */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '60px 80px',
        position: 'relative',
        color: '#fff',
      }}>
        {/* Decorative gradient circles */}
        <div style={{ position: 'absolute', top: -120, left: -120, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(10,132,255,0.15) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: -80, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,180,216,0.12) 0%, transparent 70%)' }} />

        <div style={{ position: 'relative', zIndex: 1, animation: 'fadeInUp 600ms ease-out' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 48 }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: 'linear-gradient(135deg, #0A84FF, #00B4D8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 18,
            }}>
              MD
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em' }}>MDLAND</div>
              <div style={{ fontSize: 12, color: '#8B95A8', marginTop: -2 }}>Management Dashboard</div>
            </div>
          </div>

          <h1 style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', marginBottom: 16 }}>
            Resort & Beach Park<br/>
            <span style={{ background: 'linear-gradient(135deg, #0A84FF, #00B4D8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Management Hub
            </span>
          </h1>
          <p style={{ fontSize: 16, color: '#8B95A8', lineHeight: 1.6, maxWidth: 440 }}>
            Monitor keuangan, analisis tren penjualan, dan kelola seluruh transaksi resort dalam satu dashboard yang terintegrasi.
          </p>

          {/* Stats preview */}
          <div style={{ display: 'flex', gap: 32, marginTop: 48 }}>
            {[
              { label: 'Total Revenue', value: 'Rp 847M' },
              { label: 'Transactions', value: '3,842' },
              { label: 'Occupancy', value: '87.3%' },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>{s.value}</div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — login form */}
      <div style={{
        width: 480,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 48,
      }}>
        <div style={{
          width: '100%',
          maxWidth: 380,
          background: '#fff',
          borderRadius: 20,
          padding: '40px 36px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.3)',
          animation: 'scaleIn 500ms ease-out',
        }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Welcome back</h2>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 28 }}>Sign in to your management account</p>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused('')}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  fontSize: 14,
                  border: `2px solid ${focused === 'email' ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-md)',
                  outline: 'none',
                  transition: 'border-color var(--transition-fast)',
                  color: 'var(--text-primary)',
                  background: focused === 'email' ? 'var(--primary-bg)' : 'var(--bg)',
                }}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused('')}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  fontSize: 14,
                  border: `2px solid ${focused === 'password' ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius-md)',
                  outline: 'none',
                  transition: 'border-color var(--transition-fast)',
                  color: 'var(--text-primary)',
                  background: focused === 'password' ? 'var(--primary-bg)' : 'var(--bg)',
                }}
              />
            </div>

            {error && (
              <div style={{
                padding: '10px 14px',
                background: 'var(--error-bg)',
                color: 'var(--error)',
                borderRadius: 'var(--radius-sm)',
                fontSize: 13,
                marginBottom: 16,
                animation: 'fadeIn 200ms ease',
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '13px 0',
                background: loading ? 'var(--primary-light)' : 'linear-gradient(135deg, #0A84FF, #0066CC)',
                color: '#fff',
                fontSize: 14,
                fontWeight: 600,
                borderRadius: 'var(--radius-md)',
                transition: 'all var(--transition-fast)',
                transform: loading ? 'scale(0.98)' : 'scale(1)',
                boxShadow: '0 4px 14px rgba(10,132,255,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
              onMouseEnter={(e) => { if (!loading) e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              {loading && (
                <div style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 600ms linear infinite' }} />
              )}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginTop: 20 }}>
            Demo: use any email & password
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
