import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import {
  reportPresets, ReportPreset, monthlySales, categoryRevenue,
  transactions, Transaction, formatCurrency, MonthlySales,
} from '../data/mockData';

const ReportsPage: React.FC = () => {
  const [activeReport, setActiveReport] = useState<ReportPreset | null>(null);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [generating, setGenerating] = useState<string | null>(null);

  const handleGenerate = async (report: ReportPreset) => {
    setGenerating(report.id);
    // Simulate generation
    await new Promise((r) => setTimeout(r, 1200));
    setGenerating(null);
    setActiveReport(report);
  };

  const handleExport = async (format: string) => {
    setExportStatus(`Exporting ${format}...`);
    await new Promise((r) => setTimeout(r, 800));

    // Generate CSV content
    if (format === 'CSV') {
      const header = 'ID,Customer,Type,Item,Amount,Status,Date\n';
      const rows = transactions.slice(0, 50).map((tx: Transaction) =>
        `${tx.id},${tx.customer},${tx.type},${tx.item},${tx.amount},${tx.status},${new Date(tx.date).toLocaleDateString('id-ID')}`
      ).join('\n');
      const blob = new Blob([header + rows], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mdland-report-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }

    setExportStatus(`${format} exported successfully!`);
    setTimeout(() => setExportStatus(null), 2000);
  };

  // Summary stats for report view
  const totalRevenue = monthlySales.reduce((s: number, m: MonthlySales) => s + m.revenue, 0);
  const totalTx = monthlySales.reduce((s: number, m: MonthlySales) => s + m.transactions, 0);
  const avgTx = totalRevenue / totalTx;

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div style={{ animation: 'fadeIn 300ms ease' }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Reports & Export</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>Generate comprehensive reports and export data</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['CSV', 'Excel'].map((fmt) => (
            <button
              key={fmt}
              onClick={() => handleExport(fmt)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '9px 18px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: 13,
                fontWeight: 500,
                transition: 'all var(--transition-fast)',
                boxShadow: 'var(--shadow-sm)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Export {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Export Status Toast */}
      {exportStatus && (
        <div style={{
          position: 'fixed',
          top: 84,
          right: 32,
          padding: '12px 20px',
          background: exportStatus.includes('success') ? 'var(--success)' : 'var(--primary)',
          color: '#fff',
          borderRadius: 'var(--radius-md)',
          fontSize: 13,
          fontWeight: 600,
          boxShadow: 'var(--shadow-lg)',
          animation: 'fadeInDown 300ms ease-out',
          zIndex: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          {exportStatus.includes('success') ? '✓' : '↻'} {exportStatus}
        </div>
      )}

      {/* Report Presets Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
        {reportPresets.map((report: ReportPreset, i: number) => {
          const isGenerating = generating === report.id;
          const isActive = activeReport?.id === report.id;
          const typeColors: Record<string, { bg: string; border: string }> = {
            daily: { bg: 'var(--primary-bg)', border: 'var(--primary)' },
            weekly: { bg: 'var(--warning-bg)', border: 'var(--warning)' },
            monthly: { bg: '#F3F0FF', border: '#8B5CF6' },
          };
          return (
            <div
              key={report.id}
              style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: `1px solid ${isActive ? typeColors[report.type].border : 'var(--border-light)'}`,
                padding: 20,
                boxShadow: isActive ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
                transition: 'all var(--transition-base)',
                animation: `fadeInUp 400ms ease-out ${i * 60}ms both`,
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              onClick={() => handleGenerate(report)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 'var(--radius-md)',
                  background: typeColors[report.type].bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: typeColors[report.type].border,
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                </div>
                <span style={{
                  fontSize: 10,
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: typeColors[report.type].bg,
                  color: typeColors[report.type].border,
                  fontWeight: 600,
                  textTransform: 'capitalize',
                }}>
                  {report.type}
                </span>
              </div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{report.title}</h3>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4, marginBottom: 14 }}>{report.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Last: {report.lastGenerated}</span>
                <button
                  style={{
                    padding: '5px 12px',
                    fontSize: 11,
                    fontWeight: 600,
                    borderRadius: 'var(--radius-full)',
                    background: isGenerating ? 'var(--primary-light)' : 'var(--primary)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    transition: 'all var(--transition-fast)',
                  }}
                  onClick={(e) => { e.stopPropagation(); handleGenerate(report); }}
                >
                  {isGenerating ? (
                    <>
                      <div style={{ width: 10, height: 10, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 600ms linear infinite' }} />
                      Generating
                    </>
                  ) : (
                    'Generate'
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Preview */}
      {activeReport && (
        <div style={{ animation: 'fadeInUp 400ms ease-out' }}>
          <div style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            padding: 24,
            boxShadow: 'var(--shadow-card)',
            marginBottom: 20,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>{activeReport.title}</h3>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Generated: {new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })}</p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => handleExport('CSV')}
                  style={{
                    padding: '7px 16px',
                    fontSize: 12,
                    fontWeight: 600,
                    borderRadius: 'var(--radius-full)',
                    border: '1px solid var(--border)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    transition: 'all var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                >
                  ↓ Export CSV
                </button>
                <button
                  onClick={() => window.print()}
                  style={{
                    padding: '7px 16px',
                    fontSize: 12,
                    fontWeight: 600,
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--primary)',
                    color: '#fff',
                    transition: 'all var(--transition-fast)',
                    boxShadow: '0 2px 8px rgba(10,132,255,0.3)',
                  }}
                >
                  🖨 Print
                </button>
              </div>
            </div>

            {/* Report KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
              {[
                { label: 'Total Revenue (10mo)', value: formatCurrency(totalRevenue), color: '#0A84FF' },
                { label: 'Total Transactions', value: totalTx.toLocaleString(), color: '#00C851' },
                { label: 'Avg Transaction', value: formatCurrency(Math.round(avgTx)), color: '#FF6B35' },
                { label: 'Best Month', value: 'Dec — Rp 850M', color: '#8B5CF6' },
              ].map((kpi) => (
                <div key={kpi.label} style={{
                  padding: '16px 18px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg)',
                  border: '1px solid var(--border-light)',
                }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{kpi.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: kpi.color }}>{kpi.value}</div>
                </div>
              ))}
            </div>

            {/* Report Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--text-primary)' }}>Monthly Revenue Overview</h4>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={monthlySales} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
                    <Tooltip formatter={(v: number) => formatCurrency(v)} />
                    <Bar dataKey="revenue" name="Revenue" fill="#0A84FF" radius={[6, 6, 0, 0]} barSize={24} />
                    <Bar dataKey="target" name="Target" fill="#E5E7EB" radius={[6, 6, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12, color: 'var(--text-primary)' }}>Category Distribution</h4>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={categoryRevenue} cx="50%" cy="50%" innerRadius={42} outerRadius={70} dataKey="value" stroke="none" paddingAngle={3}>
                      {categoryRevenue.map((entry: typeof categoryRevenue[0], index: number) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {categoryRevenue.map((c: typeof categoryRevenue[0]) => (
                    <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: c.color }} />
                      <span style={{ color: 'var(--text-secondary)', flex: 1 }}>{c.name}</span>
                      <span style={{ fontWeight: 600 }}>{c.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;
