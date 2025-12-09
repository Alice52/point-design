import React from 'react';
import { ChevronRight } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  items: MenuItem[];
  title?: string;
}

const MenuSection: React.FC<MenuSectionProps> = ({ items, title }) => {
  return (
    <div className="bg-white mt-3">
      {title && <h3 className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</h3>}
      <div className="flex flex-col">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className="flex items-center justify-between px-5 py-4 active:bg-gray-50 transition-colors group"
          >
            <div className="flex items-center space-x-3 text-gray-700">
              <item.icon size={20} className="text-gray-600" />
              <span className="text-[15px] font-medium text-gray-800">{item.label}</span>
            </div>
            <div className="flex items-center space-x-2">
               {item.badge !== undefined && (
                 <span className="text-xs text-gray-400">{item.badge}</span>
               )}
               <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MenuSection;