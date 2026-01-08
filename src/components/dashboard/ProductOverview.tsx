import { Package, AlertTriangle, XCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCurrency } from '@/contexts/CurrencyContext';

interface ProductStat {
  id: string;
  name: string;
  sold: number;
  revenue: number;
  stock: number;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

const mockProducts: ProductStat[] = [
  { id: '1', name: 'Premium Headphones', sold: 45, revenue: 5849.55, stock: 23, status: 'in-stock' },
  { id: '2', name: 'Wireless Mouse', sold: 78, revenue: 3119.22, stock: 5, status: 'low-stock' },
  { id: '3', name: 'USB-C Hub', sold: 34, revenue: 1699.66, stock: 0, status: 'out-of-stock' },
  { id: '4', name: 'Mechanical Keyboard', sold: 22, revenue: 3299.78, stock: 15, status: 'in-stock' },
];

const statusConfig = {
  'in-stock': { icon: CheckCircle, label: 'In Stock', class: 'status-success' },
  'low-stock': { icon: AlertTriangle, label: 'Low Stock', class: 'status-warning' },
  'out-of-stock': { icon: XCircle, label: 'Out of Stock', class: 'status-danger' },
};

export function ProductOverview() {
  const { formatAmount } = useCurrency();

  return (
    <div className="glass-card overflow-hidden fade-in">
      <div className="p-5 border-b border-border/50">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Top Products</h3>
          <span className="text-sm text-muted-foreground">This Month</span>
        </div>
      </div>
      
      <div className="p-5 space-y-4">
        {mockProducts.map((product, index) => {
          const status = statusConfig[product.status];
          const StatusIcon = status.icon;
          
          return (
            <div 
              key={product.id}
              className="flex items-center gap-4"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center">
                <Package className="w-6 h-6 text-muted-foreground" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {product.name}
                  </p>
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1",
                    status.class
                  )}>
                    <StatusIcon className="w-3 h-3" />
                    {product.stock}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {product.sold} sold • {formatAmount(product.revenue)} revenue
                </p>
              </div>
              
              {/* Progress bar showing relative sales */}
              <div className="w-24 hidden sm:block">
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-primary rounded-full transition-all duration-500"
                    style={{ width: `${(product.sold / 78) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
