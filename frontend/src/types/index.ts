// Types centralisés pour toute l'application

export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  category: string;
  date: string;
  created_at?: string;
}

export interface FormData {
  type: 'income' | 'expense';
  amount: string;
  description: string;
  category: string;
  date: string;
}

export interface Stats {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}

export type FilterType = 'all' | 'income' | 'expense';

export interface SearchFilters {
  query: string;
  category: string;
  minAmount: string;
  maxAmount: string;
  startDate: string;
  endDate: string;
}

export const CATEGORIES = {
  expense: ['Alimentation', 'Transport', 'Logement', 'Loisirs', 'Santé', 'Autre'],
  income: ['Salaire', 'Freelance', 'Investissement', 'Cadeau', 'Autre']
} as const;

export const ALL_CATEGORIES = [
  ...CATEGORIES.expense,
  ...CATEGORIES.income
].filter((cat, index, self) => self.indexOf(cat) === index);