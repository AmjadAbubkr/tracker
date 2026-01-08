import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useCurrency } from '@/contexts/CurrencyContext';

const data = [
  { name: 'Mon', income: 2400 },
  { name: 'Tue', income: 1398 },
  { name: 'Wed', income: 3800 },
  { name: 'Thu', income: 3908 },
  { name: 'Fri', income: 4800 },
  { name: 'Sat', income: 3800 },
  { name: 'Sun', income: 4300 },
];

export function IncomeChart() {
  const { formatAmount } = useCurrency();

  return (
    <div className="glass-card p-5 fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-foreground">Income Overview</h3>
          <p className="text-sm text-muted-foreground">Last 7 days performance</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-medium rounded-lg bg-primary/10 text-primary">
            Week
          </button>
          <button className="px-3 py-1.5 text-xs font-medium rounded-lg text-muted-foreground hover:bg-secondary transition-colors">
            Month
          </button>
          <button className="px-3 py-1.5 text-xs font-medium rounded-lg text-muted-foreground hover:bg-secondary transition-colors">
            Year
          </button>
        </div>
      </div>
      
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(187 85% 53%)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="hsl(187 85% 53%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 22%)" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(215 20% 65%)', fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222 47% 14%)',
                border: '1px solid hsl(217 33% 22%)',
                borderRadius: '8px',
                boxShadow: '0 4px 24px hsl(222 47% 5% / 0.4)',
              }}
              labelStyle={{ color: 'hsl(210 40% 98%)' }}
              formatter={(value: number) => [formatAmount(value), 'Income']}
            />
            <Area
              type="monotone"
              dataKey="income"
              stroke="hsl(187 85% 53%)"
              strokeWidth={2}
              fill="url(#incomeGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
