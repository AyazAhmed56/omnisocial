
export interface Platform {
  id: string;
  name: string;
  color: string;
  icon: string;
  isSynced: boolean;
  username?: string;
  scanning?: boolean;
}

export interface Metric {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}

export interface ChartData {
  name: string;
  reach: number;
  engagement: number;
  conversions: number;
}
