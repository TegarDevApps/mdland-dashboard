import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar,
} from 'recharts';
import StatCard from '../components/cards/StatCard';
import {
  dailySales, monthlySales, topProducts, categoryRevenue,
  formatCurrency, formatFullCurrency, transactions as allTransactions, Transaction,
} from '../data/mockData';

const SUMMARY = [
  {
    label: 'Total Revenue',
    value: 'Rp 847.2M',
    change: 12.5,
    color: '#0A84FF',
    bgColor: '#EBF5FF',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  },
  {
    label: 'Transactions',
    value: '3,842',
    change: 8.2,
    color: '#00C851',
    bgColor: '#E8FAF0',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  },
  {
    label: 'Active Guests',
    value: '284',
    change: -2.4,
    color: '#FF6B35',
    bgColor: '#FFF3ED',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
  {
    label: 'Occupancy Rate',
    value: '87.3%',
    change: 5.1,
    color: '#8B5CF6',
    bgColor: '#F3F0FF',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#fff',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      boxShadow: 'var(--shadow-lg)',
      fontSize: 12,
    }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color }} />
          <span style={{ color: 'var(--text-secondary)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

const DashboardPage: React.FC = () => {
  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: 28, animation: 'fadeIn 300ms ease' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>Dashboard Overview</h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>Real-time performance metrics for MDLAND Resort & Beach Park</p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginBottom: 28 }}>
        {SUMMARY.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 60} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Revenue Trend */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          padding: 24,
          boxShadow: 'var(--shadow-card)',
          animation: 'fadeInUp 500ms ease-out 200ms both',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Revenue Trend</h3>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Last 30 days performance</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['Villa', 'F&B', 'Wahana', 'Event'].map((cat, i) => (
                <span key={cat} style={{
                  fontSize: 11,
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-full)',
                  background: ['#EBF5FF', '#FFF3ED', '#E8F8FB', '#F3F0FF'][i],
                  color: ['#0A84FF', '#FF6B35', '#00B4D8', '#8B5CF6'][i],
                  fontWeight: 600,
                }}>
                  {cat}
                </span>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={dailySales} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <defs>
                <linearGradient id="gVilla" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0A84FF" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#0A84FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gFnb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF6B35" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#FF6B35" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="villa" name="Villa" stroke="#0A84FF" strokeWidth={2} fill="url(#gVilla)" />
              <Area type="monotone" dataKey="fnb" name="F&B" stroke="#FF6B35" strokeWidth={2} fill="url(#gFnb)" />
              <Area type="monotone" dataKey="wahana" name="Wahana" stroke="#00B4D8" strokeWidth={1.5} fill="transparent" />
              <Area type="monotone" dataKey="event" name="Event" stroke="#8B5CF6" strokeWidth={1.5} fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          padding: 24,
          boxShadow: 'var(--shadow-card)',
          animation: 'fadeInUp 500ms ease-out 300ms both',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Revenue by Category</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>This month's split</p>

          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={categoryRevenue}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="value"
                stroke="none"
                paddingAngle={3}
              >
                {categoryRevenue.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {categoryRevenue.map((c) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: c.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)', flex: 1 }}>{c.name}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{c.value}%</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatCurrency(c.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Monthly Comparison */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          padding: 24,
          boxShadow: 'var(--shadow-card)',
          animation: 'fadeInUp 500ms ease-out 350ms both',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Monthly Revenue vs Target</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>10-month comparison</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlySales} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" name="Revenue" fill="#0A84FF" radius={[4, 4, 0, 0]} barSize={18} />
              <Bar dataKey="target" name="Target" fill="#E5E7EB" radius={[4, 4, 0, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          padding: 24,
          boxShadow: 'var(--shadow-card)',
          animation: 'fadeInUp 500ms ease-out 400ms both',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Top Products & Services</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Best performing this month</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {topProducts.slice(0, 6).map((p, i) => {
              const typeColors: Record<string, string> = { Villa: '#0A84FF', 'F&B': '#FF6B35', Wahana: '#00B4D8', Event: '#8B5CF6' };
              const maxRevenue = topProducts[0].revenue;
              return (
                <div key={p.name} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 0',
                  borderBottom: i < 5 ? '1px solid var(--border-light)' : 'none',
                }}>
                  <div style={{
                    width: 28,
                    height: 28,
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</span>
                      <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 'var(--radius-full)', background: typeColors[p.type] + '15', color: typeColors[p.type], fontWeight: 600 }}>
                        {p.type}
                      </span>
                    </div>
                    <div style={{
                      height: 4,
                      background: 'var(--bg)',
                      borderRadius: 2,
                      marginTop: 6,
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${(p.revenue / maxRevenue) * 100}%`,
                        background: typeColors[p.type],
                        borderRadius: 2,
                        transition: 'width 600ms ease-out',
                      }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{formatCurrency(p.revenue)}</div>
                    <div style={{
                      fontSize: 11,
                      color: p.trend >= 0 ? 'var(--success)' : 'var(--error)',
                      fontWeight: 500,
                    }}>
                      {p.trend >= 0 ? '↑' : '↓'} {Math.abs(p.trend)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Transactions Preview */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-light)',
        padding: 24,
        boxShadow: 'var(--shadow-card)',
        animation: 'fadeInUp 500ms ease-out 450ms both',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>Recent Transactions</h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Latest 5 transactions</p>
          </div>
          <a href="/transactions" style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--primary)',
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)',
            transition: 'all var(--transition-fast)',
          }}>
            View All →
          </a>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Transaction ID', 'Customer', 'Type', 'Amount', 'Status', 'Date'].map((h) => (
                <th key={h} style={{ padding: '10px 12px', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', textAlign: 'left' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(() => {
              return allTransactions.slice(0, 5).map((tx: Transaction) => {
                const statusStyles: Record<string, any> = {
                  success: { bg: 'var(--success-bg)', color: 'var(--success)' },
                  pending: { bg: 'var(--warning-bg)', color: 'var(--warning)' },
                  failed: { bg: 'var(--error-bg)', color: 'var(--error)' },
                };
                const typeColors: Record<string, string> = { Villa: '#0A84FF', 'F&B': '#FF6B35', Wahana: '#00B4D8', Event: '#8B5CF6' };
                return (
                  <tr key={tx.id} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background var(--transition-fast)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                  >
                    <td style={{ padding: '12px', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{tx.id}</td>
                    <td style={{ padding: '12px', fontSize: 13, color: 'var(--text-secondary)' }}>{tx.customer}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 'var(--radius-full)', background: typeColors[tx.type] + '15', color: typeColors[tx.type], fontWeight: 600 }}>
                        {tx.type}
                      </span>
                    </td>
                    <td style={{ padding: '12px', fontSize: 13, fontWeight: 600 }}>{formatFullCurrency(tx.amount)}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 'var(--radius-full)', background: statusStyles[tx.status].bg, color: statusStyles[tx.status].color, fontWeight: 600, textTransform: 'capitalize' }}>
                        {tx.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px', fontSize: 12, color: 'var(--text-muted)' }}>
                      {new Date(tx.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                  </tr>
                );
              });
            })()}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardPage;
