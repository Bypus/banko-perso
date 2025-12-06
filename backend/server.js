import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Créer le dossier data s'il n'existe pas
const dataDir = join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialiser la base de données
const db = new Database(join(dataDir, 'bank.db'));

// Créer la table des transactions
db.exec(`
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
    amount REAL NOT NULL CHECK(amount > 0),
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Middleware
app.use(cors());
app.use(express.json());

// Routes API

// GET - Récupérer toutes les transactions
app.get('/api/transactions', (req, res) => {
  try {
    const transactions = db.prepare('SELECT * FROM transactions ORDER BY date DESC, created_at DESC').all();
    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des transactions' });
  }
});

// GET - Récupérer une transaction par ID
app.get('/api/transactions/:id', (req, res) => {
  try {
    const transaction = db.prepare('SELECT * FROM transactions WHERE id = ?').get(req.params.id);
    if (!transaction) {
      return res.status(404).json({ error: 'Transaction non trouvée' });
    }
    res.json(transaction);
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération de la transaction' });
  }
});

// POST - Créer une nouvelle transaction
app.post('/api/transactions', (req, res) => {
  try {
    const { type, amount, description, category, date } = req.body;

    // Validation
    if (!type || !amount || !description || !category || !date) {
      return res.status(400).json({ error: 'Tous les champs sont requis' });
    }

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: 'Le type doit être "income" ou "expense"' });
    }

    if (amount <= 0) {
      return res.status(400).json({ error: 'Le montant doit être positif' });
    }

    const stmt = db.prepare(`
      INSERT INTO transactions (type, amount, description, category, date)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(type, amount, description, category, date);
    
    const newTransaction = db.prepare('SELECT * FROM transactions WHERE id = ?').get(result.lastInsertRowid);
    
    res.status(201).json(newTransaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Erreur lors de la création de la transaction' });
  }
});

// PUT - Mettre à jour une transaction
app.put('/api/transactions/:id', (req, res) => {
  try {
    const { type, amount, description, category, date } = req.body;
    const { id } = req.params;

    // Vérifier que la transaction existe
    const existing = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Transaction non trouvée' });
    }

    // Validation
    if (type && !['income', 'expense'].includes(type)) {
      return res.status(400).json({ error: 'Le type doit être "income" ou "expense"' });
    }

    if (amount && amount <= 0) {
      return res.status(400).json({ error: 'Le montant doit être positif' });
    }

    const stmt = db.prepare(`
      UPDATE transactions 
      SET type = ?, amount = ?, description = ?, category = ?, date = ?
      WHERE id = ?
    `);

    stmt.run(type, amount, description, category, date, id);
    
    const updatedTransaction = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
    
    res.json(updatedTransaction);
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de la transaction' });
  }
});

// DELETE - Supprimer une transaction
app.delete('/api/transactions/:id', (req, res) => {
  try {
    const { id } = req.params;

    const existing = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Transaction non trouvée' });
    }

    const stmt = db.prepare('DELETE FROM transactions WHERE id = ?');
    stmt.run(id);
    
    res.json({ message: 'Transaction supprimée avec succès', id: parseInt(id) });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression de la transaction' });
  }
});

// GET - Statistiques
app.get('/api/stats', (req, res) => {
  try {
    const stats = {
      totalIncome: db.prepare('SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = ?').get('income').total,
      totalExpense: db.prepare('SELECT COALESCE(SUM(amount), 0) as total FROM transactions WHERE type = ?').get('expense').total,
      transactionCount: db.prepare('SELECT COUNT(*) as count FROM transactions').get().count
    };
    
    stats.balance = stats.totalIncome - stats.totalExpense;
    
    res.json(stats);
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des statistiques' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', database: 'connected' });
});

// Démarrer le serveur
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Backend API démarré sur le port ${PORT}`);
  console.log(`📊 Base de données SQLite : ${join(dataDir, 'bank.db')}`);
});