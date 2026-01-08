import { Plus, FileSpreadsheet, Package, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    { 
      label: 'Record Sale', 
      icon: Plus, 
      variant: 'glow' as const, 
      onClick: () => navigate('/sales') 
    },
    { 
      label: 'Add Product', 
      icon: Package, 
      variant: 'secondary' as const, 
      onClick: () => navigate('/products') 
    },
    { 
      label: 'Export Report', 
      icon: FileSpreadsheet, 
      variant: 'outline' as const, 
      onClick: () => {} 
    },
    { 
      label: 'View Analytics', 
      icon: TrendingUp, 
      variant: 'outline' as const, 
      onClick: () => navigate('/analytics') 
    },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <Button
            key={action.label}
            variant={action.variant}
            onClick={action.onClick}
            className="gap-2"
          >
            <Icon className="w-4 h-4" />
            {action.label}
          </Button>
        );
      })}
    </div>
  );
}
