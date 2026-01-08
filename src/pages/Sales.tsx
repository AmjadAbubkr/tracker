import { useState } from 'react';
import { Plus, Package, Minus, ShoppingCart, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCurrency } from '@/contexts/CurrencyContext';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  stock: number;
  trackInventory: boolean;
  image?: string;
}

const mockProducts: Product[] = [
  { id: '1', name: 'Premium Headphones', price: 129.99, description: 'High-quality wireless headphones', stock: 23, trackInventory: true },
  { id: '2', name: 'Wireless Mouse', price: 39.99, description: 'Ergonomic wireless mouse', stock: 5, trackInventory: true },
  { id: '3', name: 'USB-C Hub', price: 49.99, description: '7-in-1 USB-C hub', stock: 0, trackInventory: true },
  { id: '4', name: 'Mechanical Keyboard', price: 149.99, description: 'RGB mechanical keyboard', stock: 15, trackInventory: true },
  { id: '5', name: 'Monitor Stand', price: 39.99, description: 'Adjustable monitor stand', stock: 42, trackInventory: false },
  { id: '6', name: 'Webcam HD', price: 79.99, description: '1080p HD webcam', stock: 8, trackInventory: true },
];

export default function Sales() {
  const { formatAmount } = useCurrency();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isRecordOpen, setIsRecordOpen] = useState(false);

  const getStockStatus = (product: Product) => {
    if (!product.trackInventory) return null;
    if (product.stock === 0) return 'out-of-stock';
    if (product.stock <= 5) return 'low-stock';
    return 'in-stock';
  };

  const updateQuantity = (productId: string, delta: number) => {
    setQuantities(prev => {
      const current = prev[productId] || 0;
      const newValue = Math.max(0, current + delta);
      return { ...prev, [productId]: newValue };
    });
  };

  const getTotalForProduct = (product: Product) => {
    const qty = quantities[product.id] || 0;
    return qty * product.price;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sales</h1>
          <p className="text-muted-foreground">Record sales and manage your products</p>
        </div>
        <div className="flex gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary" className="gap-2">
                <Package className="w-4 h-4" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card-elevated border-border/50">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Product Name</Label>
                  <Input placeholder="Enter product name" className="input-field" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Price</Label>
                    <Input type="number" placeholder="0.00" className="input-field" />
                  </div>
                  <div className="space-y-2">
                    <Label>Initial Stock</Label>
                    <Input type="number" placeholder="0" className="input-field" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Product description..." className="input-field min-h-[80px]" />
                </div>
                <Button className="w-full" variant="glow">Add Product</Button>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={isRecordOpen} onOpenChange={setIsRecordOpen}>
            <DialogTrigger asChild>
              <Button variant="glow" className="gap-2">
                <Plus className="w-4 h-4" />
                Record Income
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-card-elevated border-border/50">
              <DialogHeader>
                <DialogTitle>Record Income</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Select Product</Label>
                  <select className="w-full h-10 px-3 rounded-lg bg-secondary/50 border border-border/50 text-foreground">
                    <option value="">Choose a product...</option>
                    {mockProducts.map(p => (
                      <option key={p.id} value={p.id}>{p.name} - {formatAmount(p.price)}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input type="number" placeholder="1" defaultValue={1} className="input-field" />
                  </div>
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input type="date" className="input-field" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Notes (optional)</Label>
                  <Textarea placeholder="Add notes..." className="input-field min-h-[60px]" />
                </div>
                <Button className="w-full" variant="glow">Record Sale</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search products..." className="pl-10 input-field" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockProducts.map((product, index) => {
          const status = getStockStatus(product);
          const qty = quantities[product.id] || 0;
          const total = getTotalForProduct(product);
          
          return (
            <div 
              key={product.id}
              className={cn(
                "glass-card p-5 fade-in transition-all duration-200",
                status === 'out-of-stock' && "opacity-60"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Product Image Placeholder */}
              <div className="w-full h-32 rounded-lg bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center mb-4">
                <Package className="w-12 h-12 text-muted-foreground/50" />
              </div>

              {/* Product Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{product.name}</h3>
                  {status && (
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0",
                      status === 'in-stock' && "status-success",
                      status === 'low-stock' && "status-warning",
                      status === 'out-of-stock' && "status-danger"
                    )}>
                      {product.stock} in stock
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                <p className="text-lg font-bold gradient-text">{formatAmount(product.price)}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-border/30">
                <div className="flex items-center gap-3">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => updateQuantity(product.id, -1)}
                    disabled={qty === 0}
                  >
                    <Minus className="w-3 h-3" />
                  </Button>
                  <span className="w-8 text-center font-medium">{qty}</span>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => updateQuantity(product.id, 1)}
                    disabled={status === 'out-of-stock' || (product.trackInventory && qty >= product.stock)}
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                
                {qty > 0 && (
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="font-semibold text-success">{formatAmount(total)}</p>
                  </div>
                )}
              </div>

              {/* Quick Add */}
              {qty > 0 && (
                <Button 
                  className="w-full mt-3 gap-2" 
                  variant="glow"
                  size="sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Record {qty} Sale{qty > 1 ? 's' : ''}
                </Button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
