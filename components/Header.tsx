import React from 'react';
import { Settings, Moon, Edit2 } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User;
  onPointsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onPointsClick }) => {
  return (
    <div className="relative bg-white overflow-hidden pb-4">
        {/* Background Decorative Shape */}
        <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-br from-emerald-50 to-white z-0" style={{ borderBottomRightRadius: '80px' }}></div>
        <div className="absolute top-[-50px] left-[-50px] w-40 h-40 bg-emerald-100/50 rounded-full blur-2xl"></div>

      <div className="relative z-10 pt-4 px-5">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-emerald-600">Account</h1>
          <div className="flex space-x-4 text-gray-600">
            <button className="p-1 hover:bg-black/5 rounded-full"><Settings size={20} /></button>
            <button className="p-1 hover:bg-black/5 rounded-full"><Moon size={20} /></button>
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex items-center space-x-4 mb-8">
            <div className="relative">
                <img 
                    src={user.avatarUrl} 
                    alt="Profile" 
                    className="w-16 h-16 rounded-full border-2 border-white shadow-sm object-cover"
                />
                <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                </div>
            </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 leading-tight">{user.name}</h2>
            <p className="text-sm text-gray-500 mb-1">{user.handle}</p>
            <div className="flex items-center text-xs text-gray-400 space-x-1">
                <span>{user.status}</span>
                <Edit2 size={10} />
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-2 mb-2">
            <StatItem label="Coupons" value={user.coupons} />
            <StatItem label="Favourites" value={user.favorites} />
            <StatItem label="Histories" value={user.histories} />
            <StatItem label="Points" value={user.points} highlight onClick={onPointsClick} />
        </div>
      </div>
    </div>
  );
};

const StatItem = ({ label, value, highlight = false, onClick }: { label: string; value: number | string; highlight?: boolean; onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center py-2 rounded-lg transition-all ${highlight ? 'bg-white shadow-sm ring-1 ring-emerald-100 hover:bg-emerald-50 cursor-pointer active:scale-95' : ''}`}
  >
    <span className="text-2xl font-black text-gray-900 font-sans tracking-tight">{value}</span>
    <span className="text-xs text-gray-500 font-medium">{label}</span>
    {highlight && <div className="mt-1 w-1 h-1 bg-emerald-500 rounded-full"></div>}
  </button>
);

export default Header;