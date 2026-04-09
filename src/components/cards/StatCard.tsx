import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, change, icon, color, bgColor, delay = 0 }) => {
  const isPositive = change >= 0;
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '22px 24px',
        border: '1px solid var(--border-light)',
        boxShadow: 'var(--shadow-card)',
        transition: 'all var(--transition-base)',
        cursor: 'default',
        animation: `fadeInUp 400ms ease-out ${delay}ms both`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.borderColor = color + '30';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-card)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--border-light)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div style={{
          width: 44,
          height: 44,
          borderRadius: 'var(--radius-md)',
          background: bgColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color,
        }}>
          {icon}
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          padding: '4px 10px',
          borderRadius: 'var(--radius-full)',
          background: isPositive ? 'var(--success-bg)' : 'var(--error-bg)',
          color: isPositive ? 'var(--success)' : 'var(--error)',
          fontSize: 12,
          fontWeight: 600,
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isPositive ? 'none' : 'rotate(180deg)' }}>
            <polyline points="18 15 12 9 6 15"/>
          </svg>
          {Math.abs(change)}%
        </div>
      </div>
      <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</div>
    </div>
  );
};

export default StatCard;
