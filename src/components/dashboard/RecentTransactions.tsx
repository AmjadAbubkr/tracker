import { ArrowUpRight, Package } from 'lucide-react';
import { useCurrency } from '@/contexts/CurrencyContext';
import { cn } from '@/lib/utils';

interface Transaction {
  id: string;
  productName: string;
  quantity: number;
  total: number;
  date: string;
  time: string;
}

const mockTransactions: Transaction[] = [
  { id: '1', productName: 'Premium Headphones', quantity: 2, total: 259.98, date: 'Today', time: '2:34 PM' },
  { id: '2', productName: 'Wireless Mouse', quantity: 5, total: 199.95, date: 'Today', time: '1:15 PM' },
  { id: '3', productName: 'USB-C Hub', quantity: 3, total: 149.97, date: 'Today', time: '11:42 AM' },
  { id: '4', productName: 'Mechanical Keyboard', quantity: 1, total: 149.99, date: 'Yesterday', time: '6:20 PM' },
  { id: '5', productName: 'Monitor Stand', quantity: 2, total: 79.98, date: 'Yesterday', time: '3:10 PM' },
];

export function RecentTransactions() {
  const { formatAmount } = useCurrency();

  return (
    <div className="glass-card overflow-hidden fade-in">
      <div className="p-5 border-b border-border/50">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Recent Transactions</h3>
          <button className="text-sm text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
            View All
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
      
      <div className="divide-y divide-border/30">
        {mockTransactions.map((transaction, index) => (
          <div 
            key={transaction.id}
            className="p-4 table-row-hover flex items-center gap-4"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center">
              <Package className="w-5 h-5 text-muted-foreground" />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {transaction.productName}
              </p>
              <p className="text-xs text-muted-foreground">
                {transaction.quantity} {transaction.quantity === 1 ? 'unit' : 'units'} • {transaction.date} at {transaction.time}
              </p>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-semibold text-success">
                +{formatAmount(transaction.total)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
