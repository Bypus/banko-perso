import React, { useState, useEffect } from 'react';
import { Check, X, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { FormData, Transaction, CATEGORIES } from '../types';

interface TransactionFormProps {
  transaction?: Transaction | null;
  saving: boolean;
  onSave: (data: FormData) => Promise<boolean>;
  onCancel: () => void;
}

interface CustomDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ value, onChange, options, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const selectedLabel = options.find(opt => opt.value === value)?.label || placeholder || 'Sélectionner';
  
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg hover:bg-[#3A3A3A] focus:outline-none focus:ring-2 focus:ring-[#E07B00] transition-colors"
      >
        <span className={value ? 'text-white' : 'text-gray-500'}>{selectedLabel}</span>
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg shadow-lg z-20">
          {options.map((opt, idx) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 transition-colors ${
                value === opt.value
                  ? 'bg-[#E07B00] text-white'
                  : 'text-gray-400 hover:bg-[#3A3A3A]'
              } ${idx === 0 ? 'rounded-t-lg' : ''} ${
                idx === options.length - 1 ? 'rounded-b-lg' : ''
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const TransactionForm: React.FC<TransactionFormProps> = ({
  transaction,
  saving,
  onSave,
  onCancel
}) => {
  const [formData, setFormData] = useState<FormData>({
    type: 'expense',
    amount: '',
    description: '',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Pré-remplir le formulaire en mode édition
  useEffect(() => {
    if (transaction) {
      setFormData({
        type: transaction.type,
        amount: transaction.amount.toString(),
        description: transaction.description,
        category: transaction.category,
        date: transaction.date
      });
    }
  }, [transaction]);

  const handleSubmit = async () => {
    const success = await onSave(formData);
    if (success) {
      // Réinitialiser le formulaire
      setFormData({
        type: 'expense',
        amount: '',
        description: '',
        category: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  return (
    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-bold text-white mb-4">
        {transaction ? 'Modifier la transaction' : 'Nouvelle transaction'}
      </h2>
      
      <div className="space-y-4">
        {/* Type de transaction */}
        <div className="flex gap-4">
          <label className="flex-1">
            <input
              type="radio"
              name="type"
              value="expense"
              checked={formData.type === 'expense'}
              onChange={(e) => setFormData({...formData, type: e.target.value as 'expense', category: ''})}
              className="mr-2"
            />
            <span className="text-gray-400">Dépense</span>
          </label>
          <label className="flex-1">
            <input
              type="radio"
              name="type"
              value="income"
              checked={formData.type === 'income'}
              onChange={(e) => setFormData({...formData, type: e.target.value as 'income', category: ''})}
              className="mr-2"
            />
            <span className="text-gray-400">Revenu</span>
          </label>
        </div>

        {/* Montant */}
        <input
          type="number"
          step="0.01"
          placeholder="Montant (€)"
          value={formData.amount}
          onChange={(e) => setFormData({...formData, amount: e.target.value})}
          className="w-full px-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500"
        />

        {/* Description */}
        <input
          type="text"
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          className="w-full px-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500"
        />

        {/* Catégorie */}
        <CustomDropdown
          value={formData.category}
          onChange={(val) => setFormData({...formData, category: val})}
          options={[
            { value: '', label: 'Sélectionner une catégorie' },
            ...CATEGORIES[formData.type].map(cat => ({ value: cat, label: cat }))
          ]}
          placeholder="Sélectionner une catégorie"
        />

        {/* Date */}
        <input
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({...formData, date: e.target.value})}
          className="w-full px-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent"
        />

        {/* Boutons */}
        <div className="flex gap-3">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 bg-[#E07B00] text-white px-4 py-2 rounded-lg hover:bg-[#C96D00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sauvegarde...
              </>
            ) : (
              <>
                <Check className="w-5 h-5" />
                {transaction ? 'Modifier' : 'Ajouter'}
              </>
            )}
          </button>
          <button
            onClick={onCancel}
            disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 bg-[#2A2A2A] text-gray-300 px-4 py-2 rounded-lg hover:bg-[#3A3A3A] transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};