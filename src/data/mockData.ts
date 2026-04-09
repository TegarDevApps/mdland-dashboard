// ==========================================
//  MDLAND Dashboard — Mock Data
// ==========================================

export interface Transaction {
  id: string;
  date: string;
  customer: string;
  email: string;
  type: 'Villa' | 'F&B' | 'Wahana' | 'Event';
  item: string;
  amount: number;
  status: 'success' | 'pending' | 'failed';
  method: string;
}

export interface DailySales {
  date: string;
  revenue: number;
  transactions: number;
  villa: number;
  fnb: number;
  wahana: number;
  event: number;
}

export interface MonthlySales {
  month: string;
  revenue: number;
  target: number;
  transactions: number;
}

export interface TopProduct {
  name: string;
  type: string;
  revenue: number;
  count: number;
  trend: number;
}

export interface SummaryCard {
  label: string;
  value: string;
  change: number;
  icon: string;
  color: string;
  bgColor: string;
}

// ── Summary Cards ──
export const summaryCards: SummaryCard[] = [
  { label: 'Total Revenue', value: 'Rp 847.2M', change: 12.5, icon: 'dollar-sign', color: '#0A84FF', bgColor: '#EBF5FF' },
  { label: 'Transactions', value: '3,842', change: 8.2, icon: 'receipt', color: '#00C851', bgColor: '#E8FAF0' },
  { label: 'Active Guests', value: '284', change: -2.4, icon: 'users', color: '#FF6B35', bgColor: '#FFF3ED' },
  { label: 'Occupancy Rate', value: '87.3%', change: 5.1, icon: 'home', color: '#8B5CF6', bgColor: '#F3F0FF' },
];

// ── Daily Sales (last 30 days) ──
const generateDailySales = (): DailySales[] => {
  const data: DailySales[] = [];
  const now = new Date(2026, 3, 9);
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const base = 18000000 + Math.random() * 22000000;
    const villa = base * (0.35 + Math.random() * 0.15);
    const fnb = base * (0.15 + Math.random() * 0.1);
    const wahana = base * (0.15 + Math.random() * 0.1);
    const event = base - villa - fnb - wahana;
    data.push({
      date: d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
      revenue: Math.round(base),
      transactions: Math.round(80 + Math.random() * 80),
      villa: Math.round(villa),
      fnb: Math.round(fnb),
      wahana: Math.round(wahana),
      event: Math.round(Math.max(event, 0)),
    });
  }
  return data;
};
export const dailySales: DailySales[] = generateDailySales();

// ── Monthly Sales ──
export const monthlySales: MonthlySales[] = [
  { month: 'Jul', revenue: 580000000, target: 550000000, transactions: 2810 },
  { month: 'Aug', revenue: 620000000, target: 600000000, transactions: 3050 },
  { month: 'Sep', revenue: 590000000, target: 600000000, transactions: 2920 },
  { month: 'Oct', revenue: 710000000, target: 650000000, transactions: 3380 },
  { month: 'Nov', revenue: 680000000, target: 700000000, transactions: 3210 },
  { month: 'Dec', revenue: 850000000, target: 750000000, transactions: 3960 },
  { month: 'Jan', revenue: 780000000, target: 750000000, transactions: 3640 },
  { month: 'Feb', revenue: 720000000, target: 750000000, transactions: 3420 },
  { month: 'Mar', revenue: 810000000, target: 800000000, transactions: 3750 },
  { month: 'Apr', revenue: 847000000, target: 800000000, transactions: 3842 },
];

// ── Top Products ──
export const topProducts: TopProduct[] = [
  { name: 'Ocean Breeze Villa', type: 'Villa', revenue: 186000000, count: 124, trend: 15.3 },
  { name: 'Jet Ski Adventure', type: 'Wahana', revenue: 98000000, count: 620, trend: 22.1 },
  { name: 'Romantic Dinner Setup', type: 'Event', revenue: 87000000, count: 58, trend: 31.5 },
  { name: 'Seafood BBQ Party', type: 'Event', revenue: 76000000, count: 280, trend: 12.8 },
  { name: 'Sunset Cruise', type: 'Wahana', revenue: 72000000, count: 360, trend: 8.4 },
  { name: 'Island Hopping Trip', type: 'Event', revenue: 68000000, count: 310, trend: 18.6 },
  { name: 'MDLAND Ocean Kitchen', type: 'F&B', revenue: 64000000, count: 1240, trend: 6.2 },
  { name: 'Tropical Suite', type: 'Villa', revenue: 58000000, count: 86, trend: -3.1 },
];

// ── Category Revenue Split ──
export const categoryRevenue = [
  { name: 'Villa', value: 38, amount: 321860000, color: '#0A84FF' },
  { name: 'F&B', value: 22, amount: 186340000, color: '#FF6B35' },
  { name: 'Wahana', value: 24, amount: 203280000, color: '#00B4D8' },
  { name: 'Event', value: 16, amount: 135520000, color: '#8B5CF6' },
];

// ── Transactions ──
const customerNames = [
  'Ahmad Rizky', 'Siti Nurhaliza', 'Budi Santoso', 'Dewi Lestari',
  'Andi Prasetyo', 'Maya Angelina', 'Reza Firmansyah', 'Putri Ayu',
  'Galih Pratama', 'Nadia Safitri', 'Fajar Nugroho', 'Rina Wulandari',
  'Hendra Wijaya', 'Lisa Permata', 'Dimas Ardianto', 'Citra Dewi',
  'Bayu Saputra', 'Indah Pertiwi', 'Kevin Amadeus', 'Sarah Octavia',
  'Taufik Hidayat', 'Anissa Rahman', 'Oscar Putra', 'Diana Kusuma',
];

const items: Record<string, string[]> = {
  Villa: ['Ocean Breeze Villa', 'Tropical Suite', 'Palm Garden Villa', 'Coral Bay Resort', 'Sunrise Pavilion'],
  'F&B': ['Grilled Lobster Set', 'Seafood Platter', 'Beach BBQ Package', 'Sunset Cocktail', 'Breakfast Buffet'],
  Wahana: ['Jet Ski (1hr)', 'Parasailing', 'Snorkeling Trip', 'Glass Bottom Boat', 'Flyboard Session'],
  Event: ['Romantic Dinner', 'Island Hopping', 'Bonfire Night', 'Yoga Sunrise', 'Proposal Setup'],
};

const methods = ['BCA Transfer', 'Mandiri Transfer', 'GoPay', 'OVO', 'DANA', 'Credit Card', 'QRIS'];

const generateTransactions = (): Transaction[] => {
  const txs: Transaction[] = [];
  const types: Transaction['type'][] = ['Villa', 'F&B', 'Wahana', 'Event'];
  const statuses: Transaction['status'][] = ['success', 'success', 'success', 'success', 'success', 'success', 'pending', 'pending', 'failed'];

  for (let i = 0; i < 200; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const customer = customerNames[Math.floor(Math.random() * customerNames.length)];
    const d = new Date(2026, 3, 9);
    d.setDate(d.getDate() - Math.floor(Math.random() * 60));
    d.setHours(Math.floor(Math.random() * 14) + 8, Math.floor(Math.random() * 60));

    let amount: number;
    switch (type) {
      case 'Villa': amount = 1500000 + Math.floor(Math.random() * 6500000); break;
      case 'F&B': amount = 85000 + Math.floor(Math.random() * 650000); break;
      case 'Wahana': amount = 150000 + Math.floor(Math.random() * 850000); break;
      case 'Event': amount = 250000 + Math.floor(Math.random() * 2750000); break;
    }

    txs.push({
      id: `TXN-${String(2000 + i).padStart(6, '0')}`,
      date: d.toISOString(),
      customer,
      email: customer.toLowerCase().replace(/\s+/g, '.') + '@email.com',
      type,
      item: items[type][Math.floor(Math.random() * items[type].length)],
      amount,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      method: methods[Math.floor(Math.random() * methods.length)],
    });
  }
  return txs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const transactions: Transaction[] = generateTransactions();

// ── Weekly Hourly Heatmap ──
export const hourlyActivity = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 14 }, (_, hour) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][day],
    hour: hour + 8,
    value: Math.round(Math.random() * 100),
  }))
).flat();

// ── Report Presets ──
export interface ReportPreset {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly';
  lastGenerated: string;
  icon: string;
}

export const reportPresets: ReportPreset[] = [
  { id: 'r1', title: 'Daily Revenue Summary', description: 'Breakdown of revenue by category, payment methods, and hourly distribution', type: 'daily', lastGenerated: '2026-04-09', icon: 'calendar' },
  { id: 'r2', title: 'Weekly Performance Report', description: 'Week-over-week comparison of KPIs, occupancy, and guest metrics', type: 'weekly', lastGenerated: '2026-04-07', icon: 'bar-chart-2' },
  { id: 'r3', title: 'Monthly Financial Statement', description: 'Comprehensive P&L overview, category analysis, and trend projections', type: 'monthly', lastGenerated: '2026-04-01', icon: 'file-text' },
  { id: 'r4', title: 'Transaction Audit Log', description: 'Detailed transaction log with status breakdown and anomaly flags', type: 'daily', lastGenerated: '2026-04-09', icon: 'shield' },
  { id: 'r5', title: 'Top Products & Services', description: 'Ranking of best-performing villas, wahana, F&B items, and events', type: 'monthly', lastGenerated: '2026-04-01', icon: 'trending-up' },
  { id: 'r6', title: 'Guest Analytics Report', description: 'Guest demographics, repeat rates, and satisfaction indicators', type: 'monthly', lastGenerated: '2026-04-01', icon: 'users' },
];

// ── Helper: Format Currency ──
export const formatCurrency = (n: number): string => {
  if (n >= 1_000_000_000) return `Rp ${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `Rp ${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `Rp ${(n / 1_000).toFixed(0)}K`;
  return `Rp ${n.toLocaleString('id-ID')}`;
};

export const formatFullCurrency = (n: number): string => {
  return `Rp ${n.toLocaleString('id-ID')}`;
};
