import React from 'react';
import { Archive, Wallet, Truck, MessageSquareQuote } from 'lucide-react';

const OrderBar: React.FC = () => {
  const items = [
    { icon: Archive, label: 'All' },
    { icon: Wallet, label: 'Unpaid' },
    { icon: Truck, label: 'Delivering' },
    { icon: MessageSquareQuote, label: 'Returning' },
  ];

  return (
    <div className="px-4">
        <div className="bg-white rounded-xl shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] py-4 flex justify-between px-6 mb-4">
        {items.map((item, index) => (
            <button key={index} className="flex flex-col items-center space-y-2 group">
            <div className="text-emerald-600 group-hover:scale-110 transition-transform duration-200">
                <item.icon size={22} strokeWidth={1.5} />
            </div>
            <span className="text-xs font-medium text-gray-600">{item.label}</span>
            </button>
        ))}
        </div>
    </div>
  );
};

export default OrderBar;