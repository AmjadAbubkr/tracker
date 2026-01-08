import { Save, Bell, Shield, Database, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useCurrency } from '@/contexts/CurrencyContext';
import { CURRENCIES, Currency } from '@/types';

export default function Settings() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your application preferences</p>
      </div>

      {/* General Settings */}
      <div className="glass-card p-6 space-y-6 fade-in">
        <div className="flex items-center gap-3 pb-4 border-b border-border/50">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <Palette className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">General Settings</h2>
            <p className="text-sm text-muted-foreground">Basic application configuration</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Business Name</Label>
            <Input defaultValue="My Business" className="input-field max-w-md" />
          </div>
          
          <div className="space-y-2">
            <Label>Default Currency</Label>
            <select 
              value={currency.code}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="w-full max-w-md h-10 px-3 rounded-lg bg-secondary/50 border border-border/50 text-foreground"
            >
              {CURRENCIES.map((curr) => (
                <option key={curr.code} value={curr.code}>
                  {curr.symbol} {curr.name} ({curr.code})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card p-6 space-y-6 fade-in" style={{ animationDelay: '50ms' }}>
        <div className="flex items-center gap-3 pb-4 border-b border-border/50">
          <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
            <Bell className="w-5 h-5 text-warning" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Notifications</h2>
            <p className="text-sm text-muted-foreground">Configure alert preferences</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Low Stock Alerts</p>
              <p className="text-sm text-muted-foreground">Get notified when products are running low</p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Daily Summary</p>
              <p className="text-sm text-muted-foreground">Receive daily income summary</p>
            </div>
            <Switch defaultChecked />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Export Reminders</p>
              <p className="text-sm text-muted-foreground">Monthly reminder to export reports</p>
            </div>
            <Switch />
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="glass-card p-6 space-y-6 fade-in" style={{ animationDelay: '100ms' }}>
        <div className="flex items-center gap-3 pb-4 border-b border-border/50">
          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
            <Database className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Data Management</h2>
            <p className="text-sm text-muted-foreground">Manage your stored data</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/30">
            <div>
              <p className="font-medium text-foreground">Local Storage</p>
              <p className="text-sm text-muted-foreground">Data is stored locally in your browser</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-medium status-success">Active</span>
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/30">
            <div>
              <p className="font-medium text-foreground">IndexedDB Backup</p>
              <p className="text-sm text-muted-foreground">Automatic backup for larger datasets</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-medium status-success">Synced</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline">Export All Data</Button>
          <Button variant="outline" className="text-destructive hover:bg-destructive/10">
            Clear All Data
          </Button>
        </div>
      </div>

      {/* Security */}
      <div className="glass-card p-6 space-y-6 fade-in" style={{ animationDelay: '150ms' }}>
        <div className="flex items-center gap-3 pb-4 border-b border-border/50">
          <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-success" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Security</h2>
            <p className="text-sm text-muted-foreground">Protect your data</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Require Confirmation for Deletes</p>
              <p className="text-sm text-muted-foreground">Ask before deleting products or entries</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button variant="glow" className="gap-2">
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
