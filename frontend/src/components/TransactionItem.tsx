import React from 'react';
import { Calendar, Tag, Edit2, Trash2 } from 'lucide-react';
import { Transaction } from '../types';

interface TransactionItemProps {
  transaction: Transaction;
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: number) => void;
  blurAmount?: boolean;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onEdit,
  onDelete,
  blurAmount = false
}) => {
  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg border-l-4 ${
        transaction.type === 'income' 
          ? 'bg-[#1A2A1A] border-green-600 hover:bg-[#1F2F1F]' 
          : 'bg-[#2A1A1A] border-red-600 hover:bg-[#2F1F1F]'
      } transition-colors`}
    >
      {/* Informations */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-semibold text-white">{transaction.description}</p>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Tag className="w-4 h-4" />
            {transaction.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {new Date(transaction.date).toLocaleDateString('fr-FR')}
          </span>
        </div>
      </div>
      
      {/* Actions */}
      <div className="flex items-center gap-3">
        <p className={`text-xl font-bold ${
          transaction.type === 'income' ? 'text-green-500' : 'text-red-500'
        } ${blurAmount ? 'blur-md select-none' : ''} transition-all`}>
          {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toFixed(2)} €
        </p>
        <button
          onClick={() => onEdit(transaction)}
          className="p-2 text-[#E07B00] hover:bg-[#2A2A2A] rounded-lg transition-colors"
          title="Modifier"
        >
          <Edit2 className="w-5 h-5" />
        </button>
        <button
          onClick={() => onDelete(transaction.id)}
          className="p-2 text-red-500 hover:bg-[#2A2A2A] rounded-lg transition-colors"
          title="Supprimer"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};