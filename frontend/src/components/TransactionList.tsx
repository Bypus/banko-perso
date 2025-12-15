import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import { Transaction } from '../types';
import { TransactionItem } from './TransactionItem';

interface TransactionListProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
}

const ITEMS_PER_PAGE = 10;
const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  onEdit,
  onDelete
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(ITEMS_PER_PAGE);
  const [showSizeDropdown, setShowSizeDropdown] = useState(false);
  const [blurAmounts, setBlurAmounts] = useState(false);
  
  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = transactions.slice(startIndex, startIndex + itemsPerPage);
  
  const handlePageSizeChange = (newSize: number) => {
    setItemsPerPage(newSize);
    setCurrentPage(1);
    setShowSizeDropdown(false);
  };

  // Group transactions by month
  const groupedTransactions = paginatedTransactions.reduce((groups: { [key: string]: Transaction[] }, transaction) => {
    const date = new Date(transaction.date);
    const monthKey = date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' });
    if (!groups[monthKey]) {
      groups[monthKey] = [];
    }
    groups[monthKey].push(transaction);
    return groups;
  }, {});

  return (
    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">
          Transactions ({transactions.length})
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setBlurAmounts(!blurAmounts)}
            className="flex items-center justify-center px-4 py-2 rounded-lg bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A] focus:outline-none transition-colors"
            title={blurAmounts ? "Afficher les montants" : "Masquer les montants"}
          >
            {blurAmounts ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
          </button>
          <div className="relative">
          <button
            onClick={() => setShowSizeDropdown(!showSizeDropdown)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A] focus:outline-none transition-colors"
          >
            {itemsPerPage} éléments
            {showSizeDropdown ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          
          {showSizeDropdown && (
            <div className="absolute right-0 mt-1 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg shadow-lg z-10">
              {PAGE_SIZE_OPTIONS.map(size => (
                <button
                  key={size}
                  onClick={() => handlePageSizeChange(size)}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    itemsPerPage === size
                      ? 'bg-[#E07B00] text-white'
                      : 'text-gray-400 hover:bg-[#3A3A3A]'
                  } ${size === PAGE_SIZE_OPTIONS[0] ? 'rounded-t-lg' : ''} ${
                    size === PAGE_SIZE_OPTIONS[PAGE_SIZE_OPTIONS.length - 1] ? 'rounded-b-lg' : ''
                  }`}
                >
                  {size} éléments
                </button>
              ))}
            </div>
          )}
          </div>
        </div>
      </div>
      
      {transactions.length === 0 ? (
        <p className="text-center text-gray-500 py-8">Aucune transaction</p>
      ) : (
        <>
          <div className="space-y-3">
            {Object.entries(groupedTransactions).map(([monthKey, monthTransactions]) => (
              <div key={monthKey}>
                <div className="sticky top-0 bg-[#1A1A1A] px-1 py-2 mb-2">
                  <h3 className="text-sm font-semibold text-gray-400 uppercase">{monthKey}</h3>
                  <div className="h-px bg-gradient-to-r from-[#E07B00]/30 to-transparent mt-1"></div>
                </div>
                <div className="space-y-3">
                  {monthTransactions.map(transaction => (
                    <TransactionItem
                      key={transaction.id}
                      transaction={transaction}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      blurAmount={blurAmounts}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 rounded-lg bg-[#2A2A2A] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3A3A3A] transition"
              >
                ←
              </button>
              
              <span className="text-gray-400 text-sm">
                Page {currentPage} / {totalPages}
              </span>
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 rounded-lg bg-[#2A2A2A] text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3A3A3A] transition"
              >
                →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};