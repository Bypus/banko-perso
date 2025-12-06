import React from 'react';
import { Wallet, PlusCircle } from 'lucide-react';

interface HeaderProps {
  onAddClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddClick }: HeaderProps) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <Wallet className="w-8 h-8 text-[#E07B00]" />
        <div>
          <h1 className="text-2xl font-bold text-white">Mon Budget</h1>
          {/* <p className="text-sm text-gray-500">Base de données SQLite</p> */}
        </div>
      </div>
      <button
        onClick={onAddClick}
        className="flex items-center gap-2 bg-[#E07B00] text-white px-4 py-2 rounded-lg hover:bg-[#C96D00] transition-colors"
      >
        <PlusCircle className="w-5 h-5" />
        Ajouter
      </button>
    </div>
  );
};