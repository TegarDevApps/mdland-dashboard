import React, { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Line,
  ComposedChart,
} from 'recharts';
import {
  dailySales, monthlySales, topProducts,
  formatCurrency, DailySales, MonthlySales,
} from '../data/mockData';

type Period = 'daily' | 'weekly' | 'monthly';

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
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: p.color || p.stroke }} />
          <span style={{ color: 'var(--text-secondary)' }}>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>{typeof p.value === 'number' && p.value > 1000 ? formatCurrency(p.value) : p.value}</span>
        </div>
      ))}
    </div>
  );
};

// Generate weekly aggregated data
const weeklyData = (() => {
  const weeks: any[] = [];
  for (let i = 0; i < dailySales.length; i += 7) {
    const chunk = dailySales.slice(i, i + 7);
    if (chunk.length === 0) break;
    weeks.push({
      week: `Week ${weeks.length + 1}`,
      revenue: chunk.reduce((s: number, d: DailySales) => s + d.revenue, 0),
      transactions: chunk.reduce((s: number, d: DailySales) => s + d.transactions, 0),
      villa: chunk.reduce((s: number, d: DailySales) => s + d.villa, 0),
      fnb: chunk.reduce((s: number, d: DailySales) => s + d.fnb, 0),
      wahana: chunk.reduce((s: number, d: DailySales) => s + d.wahana, 0),
      event: chunk.reduce((s: number, d: DailySales) => s + d.event, 0),
    });
  }
  return weeks;
})();

const SalesPage: React.FC = () => {
  const [period, setPeriod] = useState<Period>('daily');

  const chartData = period === 'daily' ? dailySales : period === 'weekly' ? weeklyData : monthlySales;
  const xKey = period === 'daily' ? 'date' : period === 'weekly' ? 'week' : 'month';

  // Month-to-month comparison
  const momData = monthlySales.map((m: MonthlySales, i: number) => ({
    ...m,
    prevRevenue: i > 0 ? monthlySales[i - 1].revenue : 0,
    growthPct: i > 0 ? ((m.revenue - monthlySales[i - 1].revenue) / monthlySales[i - 1].revenue * 100) : 0,
  }));

  return (
    <div>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div style={{ animation: 'fadeIn 300ms ease' }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Sales & Trends</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>Analyze revenue patterns and growth trends</p>
        </div>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg)', borderRadius: 'var(--radius-full)', padding: 4, border: '1px solid var(--border)' }}>
          {(['daily', 'weekly', 'monthly'] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: '7px 18px',
                fontSize: 12,
                fontWeight: period === p ? 600 : 400,
                borderRadius: 'var(--radius-full)',
                background: period === p ? 'var(--bg-card)' : 'transparent',
                color: period === p ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow: period === p ? 'var(--shadow-sm)' : 'none',
                transition: 'all var(--transition-fast)',
                textTransform: 'capitalize',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 28 }}>
        {[
          { label: 'Total Sales', value: 'Rp 847.2M', sub: 'This month', color: '#0A84FF' },
          { label: 'Avg. Transaction', value: 'Rp 2.4M', sub: 'Per transaction', color: '#00C851' },
          { label: 'Growth Rate', value: '+12.5%', sub: 'vs last month', color: '#8B5CF6' },
        ].map((kpi, i) => (
          <div key={kpi.label} style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            padding: '20px 24px',
            boxShadow: 'var(--shadow-card)',
            animation: `fadeInUp 400ms ease-out ${i * 60}ms both`,
            transition: 'all var(--transition-base)',
            cursor: 'default',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, marginBottom: 6 }}>{kpi.label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: kpi.color, letterSpacing: '-0.02em' }}>{kpi.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Main Trend Chart */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-light)',
        padding: 24,
        boxShadow: 'var(--shadow-card)',
        marginBottom: 20,
        animation: 'fadeInUp 500ms ease-out 200ms both',
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Revenue Trend — {period.charAt(0).toUpperCase() + period.slice(1)}</h3>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>Stacked area view by category</p>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="sVilla" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0A84FF" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#0A84FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="sFnb" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF6B35" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#FF6B35" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="sWahana" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00B4D8" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#00B4D8" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="sEvent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
            <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
            <Tooltip content={<CustomTooltip />} />
            {period !== 'monthly' ? (
              <>
                <Area type="monotone" dataKey="villa" name="Villa" stackId="1" stroke="#0A84FF" strokeWidth={2} fill="url(#sVilla)" />
                <Area type="monotone" dataKey="fnb" name="F&B" stackId="1" stroke="#FF6B35" strokeWidth={2} fill="url(#sFnb)" />
                <Area type="monotone" dataKey="wahana" name="Wahana" stackId="1" stroke="#00B4D8" strokeWidth={2} fill="url(#sWahana)" />
                <Area type="monotone" dataKey="event" name="Event" stackId="1" stroke="#8B5CF6" strokeWidth={2} fill="url(#sEvent)" />
              </>
            ) : (
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#0A84FF" strokeWidth={2.5} fill="url(#sVilla)" />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* MoM Growth */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          padding: 24,
          boxShadow: 'var(--shadow-card)',
          animation: 'fadeInUp 500ms ease-out 300ms both',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Month-over-Month Growth</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>Revenue comparison & growth percentage</p>
          <ResponsiveContainer width="100%" height={250}>
            <ComposedChart data={momData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v.toFixed(0)}%`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar yAxisId="left" dataKey="revenue" name="Revenue" fill="#0A84FF" radius={[4, 4, 0, 0]} barSize={20} />
              <Line yAxisId="right" type="monotone" dataKey="growthPct" name="Growth %" stroke="#FF6B35" strokeWidth={2} dot={{ r: 4, fill: '#FF6B35', stroke: '#fff', strokeWidth: 2 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products Table */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-light)',
          padding: 24,
          boxShadow: 'var(--shadow-card)',
          animation: 'fadeInUp 500ms ease-out 400ms both',
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Best Selling Products</h3>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Ranked by revenue this month</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {topProducts.map((p, i) => {
              const typeColors: Record<string, string> = { Villa: '#0A84FF', 'F&B': '#FF6B35', Wahana: '#00B4D8', Event: '#8B5CF6' };
              return (
                <div key={p.name} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  transition: 'background var(--transition-fast)',
                  cursor: 'default',
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <div style={{
                    width: 28,
                    height: 28,
                    borderRadius: 'var(--radius-sm)',
                    background: i < 3 ? 'linear-gradient(135deg, #0A84FF, #00B4D8)' : 'var(--bg)',
                    color: i < 3 ? '#fff' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{p.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                      <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 'var(--radius-full)', background: typeColors[p.type] + '15', color: typeColors[p.type], fontWeight: 600 }}>
                        {p.type}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.count} bookings</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{formatCurrency(p.revenue)}</div>
                    <div style={{ fontSize: 11, color: p.trend >= 0 ? 'var(--success)' : 'var(--error)', fontWeight: 500 }}>
                      {p.trend >= 0 ? '↑' : '↓'} {Math.abs(p.trend)}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesPage;
