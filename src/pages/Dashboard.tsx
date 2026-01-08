import { DollarSign, ShoppingCart, Package, TrendingUp } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentTransactions } from '@/components/dashboard/RecentTransactions';
import { ProductOverview } from '@/components/dashboard/ProductOverview';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { IncomeChart } from '@/components/dashboard/IncomeChart';
import { useCurrency } from '@/contexts/CurrencyContext';

export default function Dashboard() {
  const { formatAmount } = useCurrency();
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your business overview.</p>
        </div>
        <QuickActions />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Income"
          value={formatAmount(24567.89)}
          change={12.5}
          changeLabel="vs last month"
          icon={<DollarSign className="w-5 h-5" />}
          variant="primary"
        />
        <StatCard
          title="Today's Income"
          value={formatAmount(1234.56)}
          change={8.2}
          changeLabel="vs yesterday"
          icon={<TrendingUp className="w-5 h-5" />}
          variant="success"
        />
        <StatCard
          title="Transactions"
          value="156"
          change={-3.1}
          changeLabel="vs last month"
          icon={<ShoppingCart className="w-5 h-5" />}
        />
        <StatCard
          title="Products"
          value="24"
          changeLabel="4 low stock"
          icon={<Package className="w-5 h-5" />}
          variant="warning"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <IncomeChart />
        </div>
        <ProductOverview />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />
    </div>
  );
}
