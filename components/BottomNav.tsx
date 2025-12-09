import React from 'react';
import { Home, LayoutGrid, ShoppingBag, User as UserIcon, PiggyBank } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: Tab.HOME, icon: Home, label: 'Home' },
    { id: Tab.CATEGORY, icon: LayoutGrid, label: 'Category' },
    { id: Tab.CENTER, icon: PiggyBank, label: 'Center', special: true }, // The pig icon in the middle
    { id: Tab.CART, icon: ShoppingBag, label: 'Cart', badge: 4 },
    { id: Tab.ACCOUNT, icon: UserIcon, label: 'Account' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-2 flex justify-between items-end z-50 safe-area-pb">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center space-y-1 ${isActive ? 'text-emerald-600' : 'text-gray-500'}`}
          >
            <div className="relative">
              <item.icon 
                size={item.special ? 28 : 24} 
                className={item.special ? 'mb-1' : ''}
                strokeWidth={isActive || item.special ? 2.5 : 2}
              />
              {item.badge && (
                <span className="absolute -top-1 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-white">
                  {item.badge}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;