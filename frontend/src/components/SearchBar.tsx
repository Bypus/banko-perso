import React, { useState, useEffect } from 'react';
import { Search, X, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { SearchFilters, ALL_CATEGORIES } from '../types';

interface SearchBarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  resultCount: number;
  isExpanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
}

interface DropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const CustomDropdown: React.FC<DropdownProps> = ({ value, onChange, options, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const selectedLabel = options.find(opt => opt.value === value)?.label || placeholder || 'Sélectionner';
  
  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-gray-400 rounded-lg hover:bg-[#3A3A3A] focus:outline-none transition-colors text-sm"
      >
        <span className={value ? 'text-white' : 'text-gray-500'}>{selectedLabel}</span>
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg shadow-lg z-20">
          {options.map((opt, idx) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm transition-colors ${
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

interface SearchBarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  resultCount: number;
  isExpanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  filters, 
  onFiltersChange,
  resultCount,
  isExpanded,
  onExpandedChange
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Détecte si des filtres avancés sont actifs
  const hasAdvancedFilters = 
    filters.category !== '' || 
    filters.minAmount !== '' || 
    filters.maxAmount !== '' ||
    filters.startDate !== '' ||
    filters.endDate !== '';

  // Auto-ouvrir les filtres avancés si des filtres sont actifs
  useEffect(() => {
    if (hasAdvancedFilters) {
      setShowAdvanced(true);
    }
  }, [hasAdvancedFilters]);

  const updateFilter = (key: keyof SearchFilters, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      query: '',
      category: '',
      minAmount: '',
      maxAmount: '',
      startDate: '',
      endDate: ''
    });
    setShowAdvanced(false);
  };

  const hasAnyFilter = 
    filters.query !== '' || 
    filters.category !== '' || 
    filters.minAmount !== '' || 
    filters.maxAmount !== '' ||
    filters.startDate !== '' ||
    filters.endDate !== '';

  if (isScrolled && !isExpanded) {
    return (
      <div className="fixed left-4 bottom-4 w-16 h-16 z-50 transition-all duration-300 ease-out">
        <button
          onClick={() => onExpandedChange(true)}
          className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-3 w-full h-full flex items-center justify-center hover:bg-[#2A2A2A] transition-colors"
          title="Ouvrir la recherche"
        >
          <Search className="w-6 h-6 text-[#E07B00]" />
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
          className="fixed left-4 bottom-24 w-72 z-50 bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-3 max-h-96 overflow-y-auto animate-slideUp transition-all duration-300 ease-out"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-white font-semibold">Recherche et filtres</h3>
            <button
              onClick={() => onExpandedChange(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Barre de recherche principale */}
          <div className="flex gap-3 mb-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Rechercher par description..."
                value={filters.query}
                onChange={(e) => updateFilter('query', e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500"
              />
            </div>

            {/* Bouton effacer tout */}
            {hasAnyFilter && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-2 px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors"
                title="Effacer tous les filtres"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Filtres avancés */}
          <div className="grid grid-cols-2 gap-3">
            {/* Catégorie */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Catégorie</label>
              <CustomDropdown
                value={filters.category}
                onChange={(val) => updateFilter('category', val)}
                options={[
                  { value: '', label: 'Toutes' },
                  ...ALL_CATEGORIES.map(cat => ({ value: cat, label: cat }))
                ]}
                placeholder="Toutes"
              />
            </div>

            {/* Montant minimum */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Min (€)</label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={filters.minAmount}
                onChange={(e) => updateFilter('minAmount', e.target.value)}
                className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500 text-sm"
              />
            </div>

            {/* Montant maximum */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Max (€)</label>
              <input
                type="number"
                step="0.01"
                placeholder="9999.99"
                value={filters.maxAmount}
                onChange={(e) => updateFilter('maxAmount', e.target.value)}
                className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500 text-sm"
              />
            </div>

            {/* Date de début */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Début</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => updateFilter('startDate', e.target.value)}
                className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent text-sm"
              />
            </div>

            {/* Date de fin */}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Fin</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => updateFilter('endDate', e.target.value)}
                className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent text-sm"
              />
            </div>
          </div>
      </div>
      </>
    );
  }

  return (
    <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-4">
      {/* Barre de recherche principale */}
      <div className="flex gap-3 mb-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Rechercher par description..."
            value={filters.query}
            onChange={(e) => updateFilter('query', e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500"
          />
        </div>

        {/* Bouton filtres avancés */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
            showAdvanced || hasAdvancedFilters
              ? 'bg-[#E07B00] text-white'
              : 'bg-[#2A2A2A] text-gray-400 hover:bg-[#3A3A3A]'
          }`}
        >
          <Filter className="w-5 h-5" />
          Filtres
          {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {/* Bouton effacer tout */}
        {hasAnyFilter && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-2 px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition-colors"
            title="Effacer tous les filtres"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Compteur de résultats */}
      {hasAnyFilter && (
        <div className="text-sm text-gray-400 mb-3">
          {resultCount} transaction{resultCount !== 1 ? 's' : ''} trouvée{resultCount !== 1 ? 's' : ''}
        </div>
      )}

      {/* Filtres avancés */}
      {showAdvanced && (
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#2A2A2A]">
          {/* Catégorie */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Catégorie</label>
            <CustomDropdown
              value={filters.category}
              onChange={(val) => updateFilter('category', val)}
              options={[
                { value: '', label: 'Toutes les catégories' },
                ...ALL_CATEGORIES.map(cat => ({ value: cat, label: cat }))
              ]}
              placeholder="Toutes les catégories"
            />
          </div>

          {/* Montant minimum */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Montant minimum (€)</label>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              value={filters.minAmount}
              onChange={(e) => updateFilter('minAmount', e.target.value)}
              className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500 text-sm"
            />
          </div>

          {/* Montant maximum */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Montant maximum (€)</label>
            <input
              type="number"
              step="0.01"
              placeholder="9999.99"
              value={filters.maxAmount}
              onChange={(e) => updateFilter('maxAmount', e.target.value)}
              className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent placeholder-gray-500 text-sm"
            />
          </div>

          {/* Date de début */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Date de début</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => updateFilter('startDate', e.target.value)}
              className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent text-sm"
            />
          </div>

          {/* Date de fin */}
          <div>
            <label className="block text-sm text-gray-400 mb-1">Date de fin</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => updateFilter('endDate', e.target.value)}
              className="w-full px-3 py-2 bg-[#2A2A2A] border border-[#3A3A3A] text-white rounded-lg focus:ring-2 focus:ring-[#E07B00] focus:border-transparent text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
};