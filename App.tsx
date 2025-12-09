import React, { useState } from 'react';
import { Star, History, User as UserIcon, Settings, Ticket, LifeBuoy, MonitorCheck, Info } from 'lucide-react';
import Header from './components/Header';
import OrderBar from './components/OrderBar';
import MenuSection from './components/MenuSection';
import BottomNav from './components/BottomNav';
import PointsModal from './components/PointsModal';
import { User, Tab, PointHistory } from './types';

// Mock Data
const MOCK_USER: User = {
  name: 'zackzhang',
  handle: '@zzhang_xz',
  status: 'testing',
  avatarUrl: 'https://picsum.photos/200',
  coupons: 6,
  favorites: 5,
  histories: 198,
  points: 1240, // Available points
  frozenPoints: 350, // Pending points
};

const MOCK_HISTORY: PointHistory[] = [
    { id: 1, date: '2023-10-24', amount: 350, reason: 'Order #12398 Bonus', type: 'earned', status: 'frozen' },
    { id: 2, date: '2023-10-24', amount: 50, reason: 'Daily Check-in', type: 'earned', status: 'available' },
    { id: 3, date: '2023-10-23', amount: 120, reason: 'Purchase Reward', type: 'earned', status: 'available' },
    { id: 4, date: '2023-10-20', amount: 500, reason: 'Coupon Redemption', type: 'spent', status: 'used' },
    { id: 5, date: '2023-10-18', amount: 30, reason: 'Review Bonus', type: 'earned', status: 'available' },
    { id: 6, date: '2023-10-15', amount: 200, reason: 'Referral Bonus', type: 'earned', status: 'available' },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.ACCOUNT);
  const [isPointsModalOpen, setIsPointsModalOpen] = useState(false);

  const menuItemsGroup1 = [
    { icon: Star, label: 'Favourites', onClick: () => console.log('Favs') },
    { icon: History, label: 'Histories', onClick: () => console.log('History') },
    { icon: UserIcon, label: 'Profile', onClick: () => console.log('Profile') },
    { icon: Settings, label: 'Preferences', onClick: () => console.log('Prefs') },
  ];

  const menuItemsGroup2 = [
    { icon: Ticket, label: 'Coupons', onClick: () => console.log('Coupons') },
    { icon: LifeBuoy, label: 'Support', onClick: () => console.log('Support') },
    { icon: MonitorCheck, label: 'Affiliate', onClick: () => console.log('Affiliate') },
    { icon: Info, label: 'About Us', onClick: () => console.log('About') },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans text-gray-900 mx-auto max-w-md shadow-2xl overflow-hidden relative">
      
      {/* Top Header Section */}
      <Header user={MOCK_USER} onPointsClick={() => setIsPointsModalOpen(true)} />

      {/* Order Status Bar */}
      <div className="-mt-2 relative z-10">
        <OrderBar />
      </div>

      {/* Menu Lists */}
      <div className="space-y-px">
        <MenuSection items={menuItemsGroup1} />
        <MenuSection items={menuItemsGroup2} />
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Points Detail Modal (The added feature) */}
      <PointsModal 
        isOpen={isPointsModalOpen} 
        onClose={() => setIsPointsModalOpen(false)} 
        user={MOCK_USER}
        history={MOCK_HISTORY}
      />

    </div>
  );
};

export default App;