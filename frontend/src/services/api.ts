// Service centralisé pour toutes les requêtes API

import { Transaction, Stats, FormData } from '../types';

const API_URL = '/api';

// Gestion des erreurs
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Erreur réseau' }));
    throw new Error(error.error || 'Erreur lors de la requête');
  }
  return response.json();
};

// API Transactions
export const transactionsApi = {
  // Récupérer toutes les transactions
  getAll: async (): Promise<Transaction[]> => {
    const response = await fetch(`${API_URL}/transactions`);
    return handleResponse<Transaction[]>(response);
  },

  // Récupérer une transaction par ID
  getById: async (id: number): Promise<Transaction> => {
    const response = await fetch(`${API_URL}/transactions/${id}`);
    return handleResponse<Transaction>(response);
  },

  // Créer une nouvelle transaction
  create: async (data: FormData): Promise<Transaction> => {
    const payload = {
      ...data,
      amount: parseFloat(data.amount)
    };
    
    const response = await fetch(`${API_URL}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    return handleResponse<Transaction>(response);
  },

  // Mettre à jour une transaction
  update: async (id: number, data: FormData): Promise<Transaction> => {
    const payload = {
      ...data,
      amount: parseFloat(data.amount)
    };
    
    const response = await fetch(`${API_URL}/transactions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    return handleResponse<Transaction>(response);
  },

  // Supprimer une transaction
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_URL}/transactions/${id}`, {
      method: 'DELETE'
    });
    
    await handleResponse(response);
  }
};

// API Statistiques
export const statsApi = {
  get: async (): Promise<Stats> => {
    const response = await fetch(`${API_URL}/stats`);
    return handleResponse<Stats>(response);
  }
};