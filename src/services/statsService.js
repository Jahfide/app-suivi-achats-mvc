const db = require('../models/db');

const StatsService = {
  obtenirTopProduit: function(callback) {
    db.all('SELECT * FROM ACHAT', [], (err, achats) => {
      if (err) {
        return callback(err);
      }
      if (achats.length === 0) {
        return callback(null, null);
      }
      const compteur = {};
      achats.forEach(achat => {
        compteur[achat.nomProduit] = (compteur[achat.nomProduit] || 0) + 1;
      });
      let topProduit = null;
      let maxOccurrences = 0;
      for (const produit in compteur) {
        if (compteur[produit] > maxOccurrences) {
          maxOccurrences = compteur[produit];
          topProduit = produit;
        }
      }
      callback(null, topProduit);
    });
  },

  obtenirTotalDepenses: function(callback) {
    db.all('SELECT SUM(prix) as total FROM ACHAT', [], (err, result) => {
      if (err) {
        return callback(err, null);
      }
      const total = result[0].total || 0;
      callback(null, total);
    });
  }
};

module.exports = StatsService;
