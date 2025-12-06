// Hook personnalisé pour gérer toute la logique des transactions

import { useState, useEffect } from 'react';
import { Transaction, Stats, FormData } from '../types';
import { transactionsApi, statsApi } from '../services/api';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<Stats>({ 
    totalIncome: 0, 
    totalExpense: 0, 
    balance: 0, 
    transactionCount: 0 
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Charger les transactions
  const fetchTransactions = async () => {
    try {
      const data = await transactionsApi.getAll();
      setTransactions(data);
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors du chargement des transactions');
    } finally {
      setLoading(false);
    }
  };

  // Charger les statistiques
  const fetchStats = async () => {
    try {
      const data = await statsApi.get();
      setStats(data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  // Charger les données au démarrage
  useEffect(() => {
    fetchTransactions();
    fetchStats();
  }, []);

  // Créer une transaction
  const createTransaction = async (data: FormData): Promise<boolean> => {
    if (!data.amount || !data.description || !data.category) {
      alert('Tous les champs sont requis');
      return false;
    }

    setSaving(true);
    try {
      await transactionsApi.create(data);
      await fetchTransactions();
      await fetchStats();
      return true;
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la création de la transaction');
      return false;
    } finally {
      setSaving(false);
    }
  };

  // Mettre à jour une transaction
  const updateTransaction = async (id: number, data: FormData): Promise<boolean> => {
    if (!data.amount || !data.description || !data.category) {
      alert('Tous les champs sont requis');
      return false;
    }

    setSaving(true);
    try {
      await transactionsApi.update(id, data);
      await fetchTransactions();
      await fetchStats();
      return true;
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la mise à jour de la transaction');
      return false;
    } finally {
      setSaving(false);
    }
  };

  // Supprimer une transaction
  const deleteTransaction = async (id: number): Promise<boolean> => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette transaction ?')) {
      return false;
    }

    try {
      await transactionsApi.delete(id);
      await fetchTransactions();
      await fetchStats();
      return true;
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la suppression de la transaction');
      return false;
    }
  };

  return {
    transactions,
    stats,
    loading,
    saving,
    actions: {
      create: createTransaction,
      update: updateTransaction,
      delete: deleteTransaction,
      refresh: () => {
        fetchTransactions();
        fetchStats();
      }
    }
  };
};