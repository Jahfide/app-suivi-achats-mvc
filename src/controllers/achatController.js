const AchatService = require('../services/achatService');

exports.afficherFormulaireAjout = (req, res) => {
  res.render('ajoutAchat');
};

exports.ajouterAchat = (req, res) => {
  const { nomProduit, prix, dateAchat } = req.body;
  const erreurs = AchatService.validerAchat(nomProduit, prix, dateAchat);

  if (erreurs.length > 0) {
    return res.status(400).render('ajoutAchat', { erreurs });
  }

  AchatService.ajouterAchat(nomProduit, prix, dateAchat, (err) => {
    if (err) {
      return res.status(500).send("Erreur lors de l'enregistrement.");
    }
    res.redirect('/historique');
  });
};

exports.afficherHistorique = (req, res) => {
  AchatService.obtenirAchats((err, achats) => {
    if (err) {
      return res.status(500).send("Erreur lors de la récupération des achats.");
    }
    res.render('historique', { achats });
  });
};
