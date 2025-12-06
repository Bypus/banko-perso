import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { FilterType } from '../types';

interface FilterButtonsProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  isExpanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  isSearchExpanded?: boolean;
}

export const FilterButtons: React.FC<FilterButtonsProps> = ({ 
  filter, 
  onFilterChange,
  isExpanded,
  onExpandedChange,
  isSearchExpanded = false
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isScrolled && !isExpanded) {
    return (
      <div className={`fixed left-4 ${isSearchExpanded ? 'bottom-4' : 'bottom-24'} w-16 h-16 z-40 transition-all duration-300 ease-out`}>
        <button
          onClick={() => onExpandedChange(true)}
          className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-3 w-full h-full flex items-center justify-center hover:bg-[#2A2A2A] transition-colors"
          title="Ouvrir les filtres"
        >
          <ChevronDown className="w-6 h-6 text-[#E07B00]" />
        </button>
      </div>
    );
  }

  if (isExpanded) {
    return (
      <>
        <div 
          className="fixed inset-0 z-40"
          onClick={() => onExpandedChange(false)}
        />
        <div 
          className="fixed left-4 bottom-24 w-72 z-50 bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-3 animate-slideUp transition-all duration-300 ease-out"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white font-semibold">Filtres</h3>
            <button
              onClick={() => onExpandedChange(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                onFilterChange('all');
              }}
              className={`py-2 px-3 rounded-lg transition-colors ${
                filter === 'all' 
                  ? 'bg-[#E07B00] text-white' 
                  : 'bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]'
              }`}
            >
              Tout
            </button>
            <button
              onClick={() => {
                onFilterChange('income');
              }}
              className={`py-2 px-3 rounded-lg transition-colors ${
                filter === 'income' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]'
              }`}
            >
              Revenus
            </button>
            <button
              onClick={() => {
                onFilterChange('expense');
              }}
              className={`py-2 px-3 rounded-lg transition-colors ${
                filter === 'expense' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]'
              }`}
            >
              Dépenses
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-4">
      <div className="flex gap-2">
        <button
          onClick={() => onFilterChange('all')}
          className={`flex-1 py-2 rounded-lg transition-colors ${
            filter === 'all' 
              ? 'bg-[#E07B00] text-white' 
              : 'bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]'
          }`}
        >
          Tout
        </button>
        <button
          onClick={() => onFilterChange('income')}
          className={`flex-1 py-2 rounded-lg transition-colors ${
            filter === 'income' 
              ? 'bg-green-600 text-white' 
              : 'bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]'
          }`}
        >
          Revenus
        </button>
        <button
          onClick={() => onFilterChange('expense')}
          className={`flex-1 py-2 rounded-lg transition-colors ${
            filter === 'expense' 
              ? 'bg-red-600 text-white' 
              : 'bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]'
          }`}
        >
          Dépenses
        </button>
      </div>
    </div>
  );
};