import React, { useState, useMemo } from 'react';
import { transactions, Transaction, formatFullCurrency } from '../data/mockData';

const ITEMS_PER_PAGE = 15;

const typeColors: Record<string, string> = { Villa: '#0A84FF', 'F&B': '#FF6B35', Wahana: '#00B4D8', Event: '#8B5CF6' };
const statusStyles: Record<string, { bg: string; color: string }> = {
  success: { bg: 'var(--success-bg)', color: 'var(--success)' },
  pending: { bg: 'var(--warning-bg)', color: 'var(--warning)' },
  failed: { bg: 'var(--error-bg)', color: 'var(--error)' },
};

const TransactionsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [page, setPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      const matchSearch = !search ||
        tx.id.toLowerCase().includes(search.toLowerCase()) ||
        tx.customer.toLowerCase().includes(search.toLowerCase()) ||
        tx.item.toLowerCase().includes(search.toLowerCase());
      const matchType = filterType === 'All' || tx.type === filterType;
      const matchStatus = filterStatus === 'All' || tx.status === filterStatus;
      return matchSearch && matchType && matchStatus;
    });
  }, [search, filterType, filterStatus]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const statusCounts = useMemo(() => ({
    All: transactions.length,
    success: transactions.filter((t) => t.status === 'success').length,
    pending: transactions.filter((t) => t.status === 'pending').length,
    failed: transactions.filter((t) => t.status === 'failed').length,
  }), []);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24, animation: 'fadeIn 300ms ease' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>Transaction Monitoring</h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>Track and manage all resort transactions</p>
      </div>

      {/* Status Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Total', count: statusCounts.All, color: 'var(--primary)', bgColor: 'var(--primary-bg)' },
          { label: 'Success', count: statusCounts.success, color: 'var(--success)', bgColor: 'var(--success-bg)' },
          { label: 'Pending', count: statusCounts.pending, color: 'var(--warning)', bgColor: 'var(--warning-bg)' },
          { label: 'Failed', count: statusCounts.failed, color: 'var(--error)', bgColor: 'var(--error-bg)' },
        ].map((s, i) => (
          <div key={s.label} style={{
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-light)',
            padding: '16px 20px',
            boxShadow: 'var(--shadow-card)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            animation: `fadeInUp 400ms ease-out ${i * 50}ms both`,
            cursor: 'default',
            transition: 'all var(--transition-base)',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: s.bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: s.color }} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>{s.count}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters Bar */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-light)',
        padding: '16px 20px',
        boxShadow: 'var(--shadow-card)',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        marginBottom: 20,
        flexWrap: 'wrap',
        animation: 'fadeInUp 400ms ease-out 200ms both',
      }}>
        {/* Search */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'var(--bg)',
          borderRadius: 'var(--radius-full)',
          padding: '8px 14px',
          flex: 1,
          minWidth: 200,
          border: '1px solid var(--border)',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            placeholder="Search by ID, customer, or item..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: 13,
              color: 'var(--text-primary)',
              width: '100%',
            }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ color: 'var(--text-muted)', fontSize: 16, lineHeight: 1 }}>×</button>
          )}
        </div>

        {/* Type Filter */}
        <div style={{ display: 'flex', gap: 4 }}>
          {['All', 'Villa', 'F&B', 'Wahana', 'Event'].map((t) => (
            <button
              key={t}
              onClick={() => { setFilterType(t); setPage(1); }}
              style={{
                padding: '6px 14px',
                fontSize: 12,
                fontWeight: filterType === t ? 600 : 400,
                borderRadius: 'var(--radius-full)',
                background: filterType === t ? (t === 'All' ? 'var(--primary)' : typeColors[t] || 'var(--primary)') : 'transparent',
                color: filterType === t ? '#fff' : 'var(--text-muted)',
                border: filterType === t ? 'none' : '1px solid var(--border)',
                transition: 'all var(--transition-fast)',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div style={{ display: 'flex', gap: 4 }}>
          {['All', 'success', 'pending', 'failed'].map((s) => (
            <button
              key={s}
              onClick={() => { setFilterStatus(s); setPage(1); }}
              style={{
                padding: '6px 14px',
                fontSize: 12,
                fontWeight: filterStatus === s ? 600 : 400,
                borderRadius: 'var(--radius-full)',
                background: filterStatus === s ? (s === 'All' ? 'var(--text-primary)' : statusStyles[s]?.color || 'var(--text-primary)') : 'transparent',
                color: filterStatus === s ? '#fff' : 'var(--text-muted)',
                border: filterStatus === s ? 'none' : '1px solid var(--border)',
                transition: 'all var(--transition-fast)',
                textTransform: 'capitalize',
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-light)',
        boxShadow: 'var(--shadow-card)',
        overflow: 'hidden',
        animation: 'fadeInUp 500ms ease-out 300ms both',
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
            <thead>
              <tr style={{ background: 'var(--bg)' }}>
                {['ID', 'Customer', 'Type', 'Item', 'Amount', 'Method', 'Status', 'Date'].map((h) => (
                  <th key={h} style={{
                    padding: '12px 16px',
                    fontSize: 11,
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    textAlign: 'left',
                    borderBottom: '1px solid var(--border)',
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() => setSelectedTx(tx)}
                  style={{
                    borderBottom: '1px solid var(--border-light)',
                    cursor: 'pointer',
                    transition: 'background var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>{tx.id}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{tx.customer}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{tx.email}</div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 'var(--radius-full)', background: typeColors[tx.type] + '15', color: typeColors[tx.type], fontWeight: 600 }}>
                      {tx.type}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text-secondary)' }}>{tx.item}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600 }}>{formatFullCurrency(tx.amount)}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--text-secondary)' }}>{tx.method}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      fontSize: 11,
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      background: statusStyles[tx.status].bg,
                      color: statusStyles[tx.status].color,
                      fontWeight: 600,
                      textTransform: 'capitalize',
                    }}>
                      {tx.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: 'var(--text-muted)' }}>
                    {new Date(tx.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={8} style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
                    No transactions found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 20px',
          borderTop: '1px solid var(--border-light)',
        }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Showing {((page - 1) * ITEMS_PER_PAGE) + 1} – {Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} transactions
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              style={{
                padding: '6px 14px',
                fontSize: 12,
                fontWeight: 500,
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                color: page === 1 ? 'var(--text-muted)' : 'var(--text-primary)',
                background: 'var(--bg-card)',
                opacity: page === 1 ? 0.5 : 1,
                transition: 'all var(--transition-fast)',
              }}
            >
              ← Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let num: number;
              if (totalPages <= 5) num = i + 1;
              else if (page <= 3) num = i + 1;
              else if (page >= totalPages - 2) num = totalPages - 4 + i;
              else num = page - 2 + i;
              return (
                <button
                  key={num}
                  onClick={() => setPage(num)}
                  style={{
                    width: 32,
                    height: 32,
                    fontSize: 12,
                    fontWeight: page === num ? 700 : 400,
                    borderRadius: 'var(--radius-sm)',
                    border: page === num ? 'none' : '1px solid var(--border)',
                    color: page === num ? '#fff' : 'var(--text-secondary)',
                    background: page === num ? 'var(--primary)' : 'var(--bg-card)',
                    transition: 'all var(--transition-fast)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {num}
                </button>
              );
            })}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              style={{
                padding: '6px 14px',
                fontSize: 12,
                fontWeight: 500,
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border)',
                color: page === totalPages ? 'var(--text-muted)' : 'var(--text-primary)',
                background: 'var(--bg-card)',
                opacity: page === totalPages ? 0.5 : 1,
                transition: 'all var(--transition-fast)',
              }}
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Detail Modal */}
      {selectedTx && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            animation: 'fadeIn 200ms ease',
          }}
          onClick={() => setSelectedTx(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-xl)',
              padding: 32,
              width: 480,
              maxHeight: '85vh',
              overflow: 'auto',
              boxShadow: 'var(--shadow-xl)',
              animation: 'scaleIn 250ms ease-out',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>Transaction Detail</h2>
              <button
                onClick={() => setSelectedTx(null)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-muted)',
                  fontSize: 20,
                  transition: 'all var(--transition-fast)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
              >
                ×
              </button>
            </div>

            {/* Status Banner */}
            <div style={{
              padding: '14px 18px',
              borderRadius: 'var(--radius-md)',
              background: statusStyles[selectedTx.status].bg,
              marginBottom: 24,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: statusStyles[selectedTx.status].color,
              }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: statusStyles[selectedTx.status].color, textTransform: 'capitalize' }}>
                {selectedTx.status}
              </span>
            </div>

            {/* Detail Fields */}
            {[
              { label: 'Transaction ID', value: selectedTx.id },
              { label: 'Customer', value: selectedTx.customer },
              { label: 'Email', value: selectedTx.email },
              { label: 'Category', value: selectedTx.type },
              { label: 'Item', value: selectedTx.item },
              { label: 'Amount', value: formatFullCurrency(selectedTx.amount) },
              { label: 'Payment Method', value: selectedTx.method },
              { label: 'Date & Time', value: new Date(selectedTx.date).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' }) },
            ].map((field) => (
              <div key={field.label} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '12px 0',
                borderBottom: '1px solid var(--border-light)',
              }}>
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{field.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{field.value}</span>
              </div>
            ))}

            {/* Actions */}
            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              <button
                style={{
                  flex: 1,
                  padding: '11px 0',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                  fontSize: 13,
                  fontWeight: 600,
                  transition: 'all var(--transition-fast)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--border-light)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg)'; }}
              >
                Print Receipt
              </button>
              <button
                onClick={() => setSelectedTx(null)}
                style={{
                  flex: 1,
                  padding: '11px 0',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--primary)',
                  color: '#fff',
                  fontSize: 13,
                  fontWeight: 600,
                  transition: 'all var(--transition-fast)',
                  boxShadow: '0 4px 12px rgba(10,132,255,0.3)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;
