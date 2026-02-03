const express = require('express');
const router = express.Router();
const achatController = require('../controllers/achatController');

// Routes pour les achats
router.get('/', (req, res) => {
  res.render('index');
});

router.get('/ajout', achatController.afficherFormulaireAjout);
router.post('/ajout', achatController.ajouterAchat);
router.get('/historique', achatController.afficherHistorique);

module.exports = router;
