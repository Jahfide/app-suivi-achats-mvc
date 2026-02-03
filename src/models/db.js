const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Chemin vers la base de données
const dbPath = path.join(__dirname, '../../database.sqlite');

// Initialiser la base de données
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erreur de connexion à la base de données:', err.message);
  } else {
    console.log('Connecté à la base de données SQLite.');
  }
});

// Créer la table ACHAT si elle n'existe pas
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS ACHAT (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nomProduit TEXT NOT NULL,
      prix REAL NOT NULL,
      dateAchat TEXT NOT NULL
    )
  `);
});

module.exports = db;
