import { FileSpreadsheet, TrendingUp, DollarSign, ShoppingCart, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCurrency } from '@/contexts/CurrencyContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const weeklyData = [
  { name: 'Mon', income: 2400, transactions: 12 },
  { name: 'Tue', income: 1398, transactions: 8 },
  { name: 'Wed', income: 3800, transactions: 18 },
  { name: 'Thu', income: 3908, transactions: 21 },
  { name: 'Fri', income: 4800, transactions: 25 },
  { name: 'Sat', income: 3800, transactions: 19 },
  { name: 'Sun', income: 4300, transactions: 22 },
];

const monthlyData = [
  { name: 'Jan', income: 12400 },
  { name: 'Feb', income: 15800 },
  { name: 'Mar', income: 18200 },
  { name: 'Apr', income: 16500 },
  { name: 'May', income: 21000 },
  { name: 'Jun', income: 24567 },
];

const categoryData = [
  { name: 'Electronics', value: 45, color: 'hsl(187 85% 53%)' },
  { name: 'Accessories', value: 30, color: 'hsl(199 89% 48%)' },
  { name: 'Peripherals', value: 25, color: 'hsl(142 71% 45%)' },
];

export default function Analytics() {
  const { formatAmount } = useCurrency();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground">Track your business performance</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </Button>
          <Button variant="secondary" className="gap-2">
            <FileSpreadsheet className="w-4 h-4" />
            Export Daily
          </Button>
          <Button variant="glow" className="gap-2">
            <FileSpreadsheet className="w-4 h-4" />
            Export Monthly
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 fade-in">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Monthly Revenue</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatAmount(24567.89)}</p>
          <p className="text-sm text-success mt-1">+17% from last month</p>
        </div>
        
        <div className="glass-card p-5 fade-in" style={{ animationDelay: '50ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-success" />
            </div>
            <span className="text-sm text-muted-foreground">Avg. Daily Income</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatAmount(818.93)}</p>
          <p className="text-sm text-success mt-1">+5% from last week</p>
        </div>
        
        <div className="glass-card p-5 fade-in" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-muted-foreground" />
            </div>
            <span className="text-sm text-muted-foreground">Total Transactions</span>
          </div>
          <p className="text-2xl font-bold text-foreground">287</p>
          <p className="text-sm text-muted-foreground mt-1">This month</p>
        </div>
        
        <div className="glass-card p-5 fade-in" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-warning" />
            </div>
            <span className="text-sm text-muted-foreground">Avg. Order Value</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{formatAmount(85.62)}</p>
          <p className="text-sm text-success mt-1">+8% improvement</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Income Chart */}
        <div className="glass-card p-5 fade-in">
          <h3 className="font-semibold text-foreground mb-6">Weekly Income</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="weeklyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(187 85% 53%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(187 85% 53%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 22%)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222 47% 14%)',
                    border: '1px solid hsl(217 33% 22%)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(210 40% 98%)' }}
                />
                <Area type="monotone" dataKey="income" stroke="hsl(187 85% 53%)" strokeWidth={2} fill="url(#weeklyGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="glass-card p-5 fade-in" style={{ animationDelay: '100ms' }}>
          <h3 className="font-semibold text-foreground mb-6">Monthly Trend</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 22%)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222 47% 14%)',
                    border: '1px solid hsl(217 33% 22%)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(210 40% 98%)' }}
                  formatter={(value: number) => [formatAmount(value), 'Revenue']}
                />
                <Bar dataKey="income" fill="hsl(187 85% 53%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="glass-card p-5 fade-in" style={{ animationDelay: '150ms' }}>
          <h3 className="font-semibold text-foreground mb-6">Sales by Category</h3>
          <div className="h-[280px] flex items-center">
            <ResponsiveContainer width="60%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222 47% 14%)',
                    border: '1px solid hsl(217 33% 22%)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {categoryData.map((item) => (
                <div key={item.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                  <span className="text-sm font-medium text-foreground ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Transaction Volume */}
        <div className="glass-card p-5 fade-in" style={{ animationDelay: '200ms' }}>
          <h3 className="font-semibold text-foreground mb-6">Transaction Volume</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 22%)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(222 47% 14%)',
                    border: '1px solid hsl(217 33% 22%)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(210 40% 98%)' }}
                />
                <Bar dataKey="transactions" fill="hsl(142 71% 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
