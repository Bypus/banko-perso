import React, { useState, useMemo } from 'react';
import { FilterType, Transaction, SearchFilters } from './types';
import { useTransactions } from './hooks/useTransactions';
import { useSearch } from './hooks/useSearch';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { StatsCards } from './components/StatsCards';
import { TransactionForm } from './components/TransactionForm';
import { SearchBar } from './components/SearchBar';
import { FilterButtons } from './components/FilterButtons';
import { TransactionList } from './components/TransactionList';

const BankTrackerPWA: React.FC = () => {
  const { transactions, stats, loading, saving, actions } = useTransactions();
  
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    minAmount: '',
    maxAmount: '',
    startDate: '',
    endDate: ''
  });
  const [expandedSearchBar, setExpandedSearchBar] = useState(false);
  const [expandedFilterButtons, setExpandedFilterButtons] = useState(false);

  // Appliquer le filtre de type (all/income/expense)
  const typeFilteredTransactions = useMemo(() => {
    if (filter === 'all') return transactions;
    return transactions.filter(t => t.type === filter);
  }, [transactions, filter]);

  // Appliquer la recherche sur les transactions filtrées par type
  const { filteredTransactions, resultCount } = useSearch(typeFilteredTransactions, searchFilters);

  // Ouvrir le formulaire pour créer une transaction
  const handleAddClick = () => {
    setEditingTransaction(null);
    setShowForm(true);
  };

  // Ouvrir le formulaire pour éditer une transaction
  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  // Sauvegarder une transaction (création ou modification)
  const handleSave = async (formData: any) => {
    const success = editingTransaction
      ? await actions.update(editingTransaction.id, formData)
      : await actions.create(formData);

    if (success) {
      setShowForm(false);
      setEditingTransaction(null);
    }

    return success;
  };

  // Annuler le formulaire
  const handleCancel = () => {
    setShowForm(false);
    setEditingTransaction(null);
  };

  // Afficher l'écran de chargement
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-4">
      <div className="max-w-4xl mx-auto">
        {/* En-tête avec titre et bouton d'ajout */}
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl shadow-xl p-6 mb-6">
          <Header onAddClick={handleAddClick} />
          <StatsCards stats={stats} />
        </div>

        {/* Formulaire de création/édition */}
        {showForm && (
          <div className="mb-6">
            <TransactionForm
              transaction={editingTransaction}
              saving={saving}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </div>
        )}

        {/* Barre de recherche */}
        <div className="mb-6">
          <SearchBar 
            filters={searchFilters}
            onFiltersChange={setSearchFilters}
            resultCount={resultCount}
            isExpanded={expandedSearchBar}
            onExpandedChange={(expanded) => {
              setExpandedSearchBar(expanded);
              if (expanded) setExpandedFilterButtons(false);
            }}
          />
        </div>

        {/* Filtres */}
        <div className="mb-6">
          <FilterButtons 
            filter={filter} 
            onFilterChange={setFilter}
            isExpanded={expandedFilterButtons}
            onExpandedChange={(expanded) => {
              setExpandedFilterButtons(expanded);
              if (expanded) setExpandedSearchBar(false);
            }}
            isSearchExpanded={expandedSearchBar}
          />
        </div>

        {/* Liste des transactions */}
        <TransactionList
          transactions={filteredTransactions}
          onEdit={handleEdit}
          onDelete={actions.delete}
        />
      </div>
    </div>
  );
};

export default BankTrackerPWA;