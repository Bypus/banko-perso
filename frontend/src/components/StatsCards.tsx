import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { Stats } from '../types';

interface StatsCardsProps {
  stats: Stats;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const [isRevenusBlurred, setIsRevenusBlurred] = useState(true);
  const [isDépensesBlurred, setIsDépensesBlurred] = useState(true);
  const [isSoldeBlurred, setIsSoldeBlurred] = useState(true);

  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Revenus */}
      <div 
        onClick={() => setIsRevenusBlurred(!isRevenusBlurred)}
        className="bg-[#1A1A1A] border border-green-900/30 p-4 rounded-xl cursor-pointer transition-all duration-300"
      >
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-green-500" />
          <span className="text-sm text-green-400 font-medium">Revenus</span>
        </div>
        <p className={`text-2xl font-bold text-white transition-all duration-300 ${
          isRevenusBlurred ? 'blur-md' : ''
        }`}>
          {stats.totalIncome.toFixed(2)} €
        </p>
      </div>

      {/* Dépenses */}
      <div 
        onClick={() => setIsDépensesBlurred(!isDépensesBlurred)}
        className="bg-[#1A1A1A] border border-red-900/30 p-4 rounded-xl cursor-pointer transition-all duration-300"
      >
        <div className="flex items-center gap-2 mb-2">
          <TrendingDown className="w-5 h-5 text-red-500" />
          <span className="text-sm text-red-400 font-medium">Dépenses</span>
        </div>
        <p className={`text-2xl font-bold text-white transition-all duration-300 ${
          isDépensesBlurred ? 'blur-md' : ''
        }`}>
          {stats.totalExpense.toFixed(2)} €
        </p>
      </div>

      {/* Solde */}
      <div 
        onClick={() => setIsSoldeBlurred(!isSoldeBlurred)}
        className={`bg-[#1A1A1A] border ${
          stats.balance >= 0 ? 'border-[#E07B00]/30' : 'border-yellow-700/30'
        } p-4 rounded-xl cursor-pointer transition-all duration-300`}
      >
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5 text-[#E07B00]" />
          <span className="text-sm text-[#E07B00] font-medium">Solde</span>
        </div>
        <p className={`text-2xl font-bold transition-all duration-300 ${
          isSoldeBlurred ? 'blur-md' : ''
        } ${
          stats.balance >= 0 ? 'text-white' : 'text-yellow-400'
        }`}>
          {stats.balance.toFixed(2)} €
        </p>
      </div>
    </div>
  );
};