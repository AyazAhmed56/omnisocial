
import React from 'react';
import { 
  Youtube, Instagram, Users, Twitter, Pin, Linkedin, MessageSquare, 
  Send, HelpCircle, ShoppingCart, LayoutDashboard, Layers, 
  BarChart2, Target, Calendar, MessageCircle, Mic, FileText, 
  Zap, Database, Server, Box, Link
} from 'lucide-react';
import { Platform } from './types';

export const PLATFORMS_STORAGE_KEY = 'omnisocial_synced_platforms';

export const PLATFORMS: Platform[] = [
  { id: 'youtube', name: 'YouTube', color: '#FF0000', icon: 'Youtube', isSynced: false },
  { id: 'instagram', name: 'Instagram', color: '#E4405F', icon: 'Instagram', isSynced: false },
  { id: 'reddit', name: 'Reddit', color: '#FF4500', icon: 'Users', isSynced: false },
  { id: 'x', name: 'X', color: '#000000', icon: 'Twitter', isSynced: false },
  { id: 'pinterest', name: 'Pinterest', color: '#BD081C', icon: 'Pin', isSynced: false },
  { id: 'linkedin', name: 'LinkedIn', color: '#0077B5', icon: 'Linkedin', isSynced: false },
  { id: 'threads', name: 'Threads', color: '#FFFFFF', icon: 'MessageSquare', isSynced: false },
  { id: 'telegram', name: 'Telegram', color: '#0088CC', icon: 'Send', isSynced: false },
  { id: 'quora', name: 'Quora', color: '#A82400', icon: 'HelpCircle', isSynced: false },
  { id: 'meesho', name: 'Meesho', color: '#F43397', icon: 'ShoppingCart', isSynced: false },
];

export const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/sources', label: 'Social Media', icon: Link },
  { path: '/comparison', label: 'Comparison', icon: Layers },
  { path: '/patterns', label: 'Analysis Lab', icon: BarChart2 },
  { path: '/planning', label: 'Strategic Planner', icon: Target },
  { path: '/assistant', label: 'AI Assistant', icon: MessageCircle },
  { path: '/voice', label: 'Voice Agent', icon: Mic },
  { path: '/reports', label: 'Reporting Studio', icon: FileText },
];

export const STORAGE_BUCKETS = [
  { name: 'File Buckets', icon: Box, color: 'text-cyan-400', usage: 72 },
  { name: 'Analysis Buckets', icon: Database, color: 'text-purple-400', usage: 45 },
  { name: 'Vector Buckets', icon: Server, color: 'text-pink-400', usage: 89 },
];

export const DUMMY_CHART_DATA = [
  { name: 'Week 1', reach: 4500, engagement: 2400, conversions: 1200 },
  { name: 'Week 2', reach: 5200, engagement: 1398, conversions: 2100 },
  { name: 'Week 3', reach: 6800, engagement: 9800, conversions: 2290 },
  { name: 'Week 4', reach: 7200, engagement: 3908, conversions: 2000 },
  { name: 'Week 5', reach: 9100, engagement: 4800, conversions: 2181 },
  { name: 'Week 6', reach: 11200, engagement: 3800, conversions: 2500 },
];
