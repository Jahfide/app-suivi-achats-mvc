const StatsService = require('../services/statsService');

exports.afficherTopProduit = (req, res) => {
  StatsService.obtenirTopProduit((err, topProduit) => {
    if (err) {
      return res.status(500).send("Erreur lors de la récupération des achats.");
    }
    res.render('topProduit', { topProduit });
  });
};

exports.afficherTotalDepenses = (req, res) => {
  StatsService.obtenirTotalDepenses((err, total) => {
    if (err) {
      return res.status(500).send("Erreur lors du calcul du total.");
    }
    res.render('totalDepenses', { total });
  });
};

