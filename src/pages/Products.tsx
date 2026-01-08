import { Plus, Search, MoreVertical, Edit, Trash2, Package, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCurrency } from '@/contexts/CurrencyContext';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  stock: number;
  trackInventory: boolean;
  totalSold: number;
  revenue: number;
}

const mockProducts: Product[] = [
  { id: '1', name: 'Premium Headphones', price: 129.99, description: 'High-quality wireless headphones with noise cancellation', stock: 23, trackInventory: true, totalSold: 45, revenue: 5849.55 },
  { id: '2', name: 'Wireless Mouse', price: 39.99, description: 'Ergonomic wireless mouse with precision tracking', stock: 5, trackInventory: true, totalSold: 78, revenue: 3119.22 },
  { id: '3', name: 'USB-C Hub', price: 49.99, description: '7-in-1 USB-C hub with 4K HDMI output', stock: 0, trackInventory: true, totalSold: 34, revenue: 1699.66 },
  { id: '4', name: 'Mechanical Keyboard', price: 149.99, description: 'RGB mechanical keyboard with Cherry MX switches', stock: 15, trackInventory: true, totalSold: 22, revenue: 3299.78 },
  { id: '5', name: 'Monitor Stand', price: 39.99, description: 'Adjustable monitor stand with cable management', stock: 42, trackInventory: false, totalSold: 56, revenue: 2239.44 },
  { id: '6', name: 'Webcam HD', price: 79.99, description: '1080p HD webcam with built-in microphone', stock: 8, trackInventory: true, totalSold: 31, revenue: 2479.69 },
];

export default function Products() {
  const { formatAmount } = useCurrency();

  const getStockStatus = (product: Product) => {
    if (!product.trackInventory) return null;
    if (product.stock === 0) return { label: 'Out of Stock', class: 'status-danger' };
    if (product.stock <= 5) return { label: 'Low Stock', class: 'status-warning' };
    return { label: 'In Stock', class: 'status-success' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory</p>
        </div>
        <Button variant="glow" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{mockProducts.length}</p>
          <p className="text-sm text-muted-foreground">Total Products</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-success">93</p>
          <p className="text-sm text-muted-foreground">In Stock</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-warning">2</p>
          <p className="text-sm text-muted-foreground">Low Stock</p>
        </div>
        <div className="glass-card p-4 text-center">
          <p className="text-2xl font-bold text-destructive">1</p>
          <p className="text-sm text-muted-foreground">Out of Stock</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search products..." className="pl-10 input-field" />
      </div>

      {/* Products Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Product</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Price</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Stock</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Sold</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Revenue</th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockProducts.map((product, index) => {
                const status = getStockStatus(product);
                
                return (
                  <tr 
                    key={product.id} 
                    className="border-b border-border/30 table-row-hover fade-in"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center shrink-0">
                          <Package className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-foreground truncate">{product.name}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[200px]">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold gradient-text">{formatAmount(product.price)}</span>
                    </td>
                    <td className="p-4">
                      {status ? (
                        <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", status.class)}>
                          {product.stock} units
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground">Not tracked</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-foreground">{product.totalSold} units</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-medium text-success">{formatAmount(product.revenue)}</span>
                    </td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Edit className="w-4 h-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
