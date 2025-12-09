export interface User {
  name: string;
  handle: string;
  status: string;
  avatarUrl: string;
  coupons: number;
  favorites: number;
  histories: number;
  points: number;
  frozenPoints: number;
}

export interface MenuItem {
  icon: React.ElementType;
  label: string;
  badge?: number;
  onClick?: () => void;
}

export interface PointHistory {
  id: number;
  date: string;
  amount: number;
  reason: string;
  type: 'earned' | 'spent';
  status: 'available' | 'frozen' | 'used';
}

export enum Tab {
  HOME = 'home',
  CATEGORY = 'category',
  CENTER = 'center',
  CART = 'cart',
  ACCOUNT = 'account'
}