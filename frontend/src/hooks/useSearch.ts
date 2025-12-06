// Hook pour gérer la logique de recherche et filtrage

import { useMemo } from 'react';
import { Transaction, SearchFilters } from '../types';

export const useSearch = (transactions: Transaction[], filters: SearchFilters) => {
  // Filtrer les transactions selon tous les critères
  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      // Filtre par texte de recherche (description)
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const matchesDescription = transaction.description.toLowerCase().includes(query);
        if (!matchesDescription) return false;
      }

      // Filtre par catégorie
      if (filters.category && transaction.category !== filters.category) {
        return false;
      }

      // Filtre par montant minimum
      if (filters.minAmount) {
        const minAmount = parseFloat(filters.minAmount);
        if (!isNaN(minAmount) && transaction.amount < minAmount) {
          return false;
        }
      }

      // Filtre par montant maximum
      if (filters.maxAmount) {
        const maxAmount = parseFloat(filters.maxAmount);
        if (!isNaN(maxAmount) && transaction.amount > maxAmount) {
          return false;
        }
      }

      // Filtre par date de début
      if (filters.startDate) {
        if (transaction.date < filters.startDate) {
          return false;
        }
      }

      // Filtre par date de fin
      if (filters.endDate) {
        if (transaction.date > filters.endDate) {
          return false;
        }
      }

      return true;
    });
  }, [transactions, filters]);

  return {
    filteredTransactions,
    resultCount: filteredTransactions.length
  };
};